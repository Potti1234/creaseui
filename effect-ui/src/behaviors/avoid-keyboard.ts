import { Mount, UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { VirtualKeyboard } from 'effect/ui/kit'
import { Effect, Queue, Schema, Stream } from 'effect'

export type Length = Readonly<{ percent: number; px: number }>

/** Sums the `%` and `px` terms of a CSS length such as `calc(50% - 4px)`. */
export const lengthOf = (value: string): Length => {
  let percent = 0
  let px = 0
  for (const [, number = '0', unit] of value
    .replaceAll(' ', '')
    .matchAll(/([+-]?[\d.]+(?:e[+-]?\d+)?)(%|px)?/gi)) {
    if (unit === '%') percent += Number.parseFloat(number)
    else px += Number.parseFloat(number)
  }
  return { percent, px }
}

export const cssLength = ({ percent, px }: Length): string =>
  !percent
    ? `${px}px`
    : `calc(${percent}% ${px < 0 ? '-' : '+'} ${Math.abs(px)}px)`

/** Splits a computed `translate` into its axes; `y` is parsed. */
export const parseTranslate = (
  value: string,
): Readonly<{ x: string; y: Length; z: string | undefined }> => {
  const [x = '0px', y = '0px', z] =
    value === 'none' ? [] : value.split(/ (?![^(]*\))/)
  return { x, y: lengthOf(y), z }
}

export type Box = Readonly<{ top: number; bottom: number; height: number }>

/** Where `box`, measured with the translate `now`, sits at translate `rest`. */
export const restingBox = (box: Box, rest: Length, now: Length): Box => {
  const shift =
    now.px - rest.px + ((now.percent - rest.percent) * box.height) / 100
  return {
    top: box.top - shift,
    bottom: box.bottom - shift,
    height: box.height,
  }
}

/**
 * The pixels of a resting box, in layout viewport coordinates, that the
 * keyboard's `band` (from `VirtualKeyboard.watch`) hides. A box that starts
 * below the layout viewport is never lifted, and its part below the layout
 * viewport doesn't count.
 */
export const coveredPixels = (
  box: Readonly<{ top: number; bottom: number }>,
  band: VirtualKeyboard.Band | null,
): number => {
  if (band === null) return 0
  const layoutBottom = band.bottom + band.inset
  if (box.top >= layoutBottom) return 0
  return Math.round(
    Math.max(0, Math.min(box.bottom, layoutBottom) - band.bottom),
  )
}

/** Whether the keyboard is up, and how far the element is lifted, in px. */
export const Avoidance = Schema.Struct({
  keyboard: Schema.Boolean,
  lift: Schema.Number,
})
export type Avoidance = typeof Avoidance.Type

const sameAvoidance = (self: Avoidance, that: Avoidance): boolean =>
  self.keyboard === that.keyboard && self.lift === that.lift

/**
 * A stream mount for a bar or footer the on-screen keyboard covers. It
 * follows `VirtualKeyboard.watch`, lifts the node with `translate` by the
 * pixels the keyboard hides, marks it with `data-keyboard` while a keyboard
 * is up, and reports each change as an `Avoidance`. It owns `translate`
 * while mounted and restores the inline value when it ends. Map the result
 * with `Mount.map`, or to `Component.noop` when only the lift is needed.
 */
export const AvoidKeyboard = Mount.makeStream(
  'CreaseLiftAboveKeyboard',
  { args: {} },
  (element: HTMLElement) =>
    Stream.callback<Avoidance>(queue =>
      Effect.gen(function* () {
        const view = element.ownerDocument.defaultView
        if (view === null) return yield* Effect.never
        const own = element.style.translate
        const shown = () =>
          parseTranslate(view.getComputedStyle(element).translate)
        const rest = shown()
        let band: VirtualKeyboard.Band | null = null
        let lift = 0
        let frame = 0
        const update = () => {
          frame = 0
          element.toggleAttribute('data-keyboard', band !== null)
          const next = coveredPixels(
            restingBox(element.getBoundingClientRect(), rest.y, shown().y),
            band,
          )
          if (next !== lift) {
            lift = next
            const y = cssLength({
              percent: rest.y.percent,
              px: rest.y.px - lift,
            })
            element.style.translate = lift
              ? [rest.x, y, rest.z].filter(Boolean).join(' ')
              : own
          }
          Queue.offerUnsafe(queue, { keyboard: band !== null, lift })
        }
        const scrolled = () => {
          if ((band !== null || lift !== 0) && frame === 0)
            frame = view.requestAnimationFrame(update)
        }
        yield* Effect.acquireRelease(
          Effect.sync(() =>
            view.addEventListener('scroll', scrolled, {
              capture: true,
              passive: true,
            }),
          ),
          () =>
            Effect.sync(() => {
              view.removeEventListener('scroll', scrolled, { capture: true })
              view.cancelAnimationFrame(frame)
              element.style.translate = own
              element.removeAttribute('data-keyboard')
            }),
        )
        yield* Stream.runForEach(VirtualKeyboard.watch(element), next =>
          Effect.sync(() => {
            band = next
            update()
          }),
        )
        return yield* Effect.never
      }),
    ).pipe(Stream.changesWith(sameAvoidance)),
)

const Message = UiSchema.TaggedEnum({ Changed: Avoidance.fields })

/** `Changed` fires each time the keyboard or the lift changes. */
export const AvoidKeyboardEvents = Message

/**
 * Lifts its `root` above the on-screen keyboard. The parts carry `keyboard`
 * and `lift` for the view, and `Changed` reports them to the parent.
 */
export const AvoidKeyboardBehavior = Html.component({
  name: 'CreaseAvoidKeyboard',
  model: Avoidance,
  message: Message,
  events: Message,
}).make({
  init: () => ({ keyboard: false, lift: 0 }),
  update: {
    Changed: ($, event) =>
      sameAvoidance($.model, event)
        ? $.model
        : $.evolve({ keyboard: event.keyboard, lift: event.lift }).emit(event),
  },
  parts: (p, model) => ({
    keyboard: model.keyboard,
    lift: model.lift,
    root: p.part(
      ['div', 'footer', 'form', 'section', 'aside', 'nav', 'header'],
      element =>
        element.onMount(AvoidKeyboard().pipe(Mount.map(Message.Changed))),
    ),
  }),
})
