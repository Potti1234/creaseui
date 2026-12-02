import { Subscription, UiSchema } from 'effect/ui'
import { Html, HtmlSubscription } from 'effect/ui/html'
import { Effect, Queue, Schema, Stream } from 'effect'

export const PointerPrecision = Schema.Literals([
  'fine',
  'coarse',
  'none',
  'unknown',
])
export type PointerPrecision = typeof PointerPrecision.Type
export const PointerHover = Schema.Literals(['hover', 'none', 'unknown'])
export type PointerHover = typeof PointerHover.Type

/** The primary pointer's and every attached pointer's capabilities. */
export const PointerKind = Schema.Struct({
  pointer: PointerPrecision,
  hover: PointerHover,
  anyPointer: PointerPrecision,
  anyHover: PointerHover,
})
export type PointerKind = typeof PointerKind.Type

/** Known values to start from, such as `pointerKindOf` of a client hint. */
export const PointerKindSeed = Schema.Struct({
  pointer: Schema.optional(PointerPrecision),
  hover: Schema.optional(PointerHover),
  anyPointer: Schema.optional(PointerPrecision),
  anyHover: Schema.optional(PointerHover),
})
export type PointerKindSeed = typeof PointerKindSeed.Type

export const init = (initial: PointerKindSeed = {}): PointerKind => ({
  pointer: initial.pointer ?? 'unknown',
  hover: initial.hover ?? 'unknown',
  anyPointer: initial.anyPointer ?? 'unknown',
  anyHover: initial.anyHover ?? 'unknown',
})

export const samePointerKind = (self: PointerKind, that: PointerKind) =>
  self.pointer === that.pointer &&
  self.hover === that.hover &&
  self.anyPointer === that.anyPointer &&
  self.anyHover === that.anyHover

export const queries = [
  '(pointer: fine)',
  '(pointer: coarse)',
  '(pointer: none)',
  '(hover: hover)',
  '(hover: none)',
  '(any-pointer: fine)',
  '(any-pointer: coarse)',
  '(any-pointer: none)',
  '(any-hover: hover)',
  '(any-hover: none)',
] as const

/** Reads the capabilities from a `matchMedia`-like function. */
export const read = (
  matchMedia: (query: string) => { matches: boolean },
): PointerKind => {
  const matches = queries.map(query => matchMedia(query).matches)
  const precision = (offset: number): PointerPrecision =>
    matches[offset]
      ? 'fine'
      : matches[offset + 1]
        ? 'coarse'
        : matches[offset + 2]
          ? 'none'
          : 'unknown'
  const hover = (offset: number): PointerHover =>
    matches[offset] ? 'hover' : matches[offset + 1] ? 'none' : 'unknown'
  return {
    pointer: precision(0),
    hover: hover(3),
    anyPointer: precision(5),
    anyHover: hover(8),
  }
}

/** Seeds the primary pointer from a `Sec-CH-UA-Mobile` client hint. */
export const pointerKindOf = (mobileHint?: string | null): PointerKindSeed => {
  const hint = mobileHint?.trim()
  return hint === '?1'
    ? { pointer: 'coarse', hover: 'none' }
    : hint === '?0'
      ? { pointer: 'fine', hover: 'hover' }
      : {}
}

/** Only a primary pointer that reports hover counts; unknown does not. */
export const canHover = (kind: PointerKind): boolean => kind.hover === 'hover'

/**
 * The capabilities from `HtmlSubscription.MediaQueries`: once when the
 * Stream starts, then on each change. Every change reads all queries, as a
 * browser updates them before it fires the first event, so a new device
 * arrives as one value. Without a media query source (on the server) it
 * sends nothing.
 */
export const changes: Stream.Stream<PointerKind> = Stream.unwrap(
  Effect.gen(function* () {
    const source = yield* HtmlSubscription.MediaQueries
    return Stream.callback<PointerKind>(queue => {
      const send = () =>
        Queue.offerUnsafe(
          queue,
          read(query => ({ matches: source.matches(query) ?? false })),
        )
      return Effect.acquireRelease(
        Effect.sync(() => {
          const stops = queries.map(query => source.listen(query, send))
          if (queries.some(query => source.matches(query) !== undefined)) send()
          return stops
        }),
        stops =>
          Effect.sync(() => {
            for (const stop of stops) stop()
          }),
      )
    })
  }),
).pipe(Stream.changesWith(samePointerKind))

/**
 * A Subscription to `changes`, for a component that keeps the capabilities
 * in its own Model: `subscriptions: () => [PointerKind.track(kind =>
 * Message.ChangedPointerKind({ kind }))]`. Its key is fixed, so the first
 * `handler` stays in use.
 */
export const track = <Msg>(
  handler: (kind: PointerKind) => Msg,
): Subscription.Subscription<Msg> =>
  Subscription.make('crease/pointerKind', Stream.map(changes, handler))

const Message = UiSchema.TaggedEnum({ Changed: PointerKind.fields })

/** `Changed` fires each time the live capabilities differ from the Model. */
export const PointerKindEvents = Message

/**
 * Follows the pointer media features. `initial` seeds the first render,
 * such as on the server; live values replace it after mounting. The parts
 * carry the four features and `canHover`.
 */
export const PointerKindBehavior = Html.component({
  name: 'CreasePointerKind',
  props: Schema.Struct({ initial: Schema.optional(PointerKindSeed) }),
  model: PointerKind,
  message: Message,
  events: Message,
}).make({
  init: ({ props }) => init(props.initial),
  update: {
    Changed: ($, event) =>
      samePointerKind($.model, event)
        ? $.model
        : $.set({
            pointer: event.pointer,
            hover: event.hover,
            anyPointer: event.anyPointer,
            anyHover: event.anyHover,
          }).emit(event),
  },
  subscriptions: () => [track(Message.Changed)],
  parts: (_p, model) => ({ ...model, canHover: canHover(model) }),
})
