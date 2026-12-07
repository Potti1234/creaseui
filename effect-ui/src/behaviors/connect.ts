import { Mount, UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Effect, Queue, Schema, Stream } from 'effect'

export const Connection = Schema.Struct({
  from: Schema.String,
  to: Schema.String,
})
export type Connection = typeof Connection.Type

const Point = Schema.Struct({ x: Schema.Number, y: Schema.Number })
const Reason = Schema.Literals(['Drag', 'ConnectKey'])
const Draft = Schema.Struct({
  from: Schema.String,
  to: Schema.NullOr(Schema.String),
  point: Point,
  reason: Reason,
})
const Props = Schema.Struct({
  pairs: Schema.Array(Connection),
  radius: Schema.optional(Schema.Number),
})
export const ConnectEvents = UiSchema.TaggedEnum({
  RequestedConnection: { ...Connection.fields, reason: Reason },
  Canceled: { from: Schema.String },
})
const Message = UiSchema.TaggedEnum({
  DraftChanged: { draft: Draft },
  Finished: {
    ...Connection.fields,
    to: Schema.NullOr(Schema.String),
    reason: Reason,
  },
})
type Message = typeof Message.Type
type Point = typeof Point.Type
type Port = Point & { readonly key: string }

const allows = (pairs: ReadonlyArray<Connection>, from: string, to: string) =>
  from !== to && pairs.some(pair => pair.from === from && pair.to === to)

const arrows = new Map<string, readonly [number, number]>([
  ['ArrowUp', [0, -1]],
  ['ArrowDown', [0, 1]],
  ['ArrowLeft', [-1, 0]],
  ['ArrowRight', [1, 0]],
])

const nearestInDirection = (
  current: Port,
  candidates: readonly Port[],
  [dx, dy]: readonly [number, number],
) => {
  let best: { port: Port; score: number; inCone: boolean } | undefined
  for (const port of candidates) {
    const x = port.x - current.x
    const y = port.y - current.y
    const ahead = x * dx + y * dy
    if (ahead <= 0) continue
    const aside = Math.abs(dx ? y : x)
    const inCone = aside <= ahead
    const score = ahead + aside * 2
    if (
      best === undefined ||
      (inCone && !best.inCone) ||
      (inCone === best.inCone && score < best.score)
    ) {
      best = { port, score, inCone }
    }
  }
  return best?.port
}

const portSelector = '[data-connect-key]'
const rootSelector = '[data-slot="connect"]'
const center = (element: Element) => {
  const rect = element.getBoundingClientRect()
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

const ObservePorts = Mount.makeStream(
  'ObserveCreaseConnectPorts',
  { args: { pairs: Schema.Array(Connection), radius: Schema.Number } },
  (root: HTMLDivElement, args, changes) =>
    Stream.callback<Message>(queue =>
      Effect.gen(function* () {
        const doc = root.ownerDocument
        let { pairs, radius } = args
        let session:
          | { from: string; to: string | null; pointer: number | null }
          | undefined
        const emit = (message: Message) => Queue.offerUnsafe(queue, message)
        const portAt = (target: EventTarget | null) => {
          const port =
            target instanceof Element
              ? target.closest<HTMLElement>(portSelector)
              : null
          return port?.closest(rootSelector) === root ? port : null
        }
        const measure = (): Port[] =>
          Array.from(root.querySelectorAll<HTMLElement>(portSelector)).flatMap(
            port => {
              const key = port.dataset['connectKey']
              return key !== undefined &&
                port.closest(rootSelector) === root &&
                port.getClientRects().length > 0
                ? [{ key, ...center(port) }]
                : []
            },
          )
        const canStart = (from: string) =>
          pairs.some(pair => pair.from === from && pair.to !== from)
        const reason = (active: NonNullable<typeof session>) =>
          active.pointer === null ? 'ConnectKey' : 'Drag'
        const aim = (point: Point, to: string | null) => {
          if (session === undefined) return
          const rect = root.getBoundingClientRect()
          if (rect.width === 0 || rect.height === 0) return
          session.to = to
          emit(
            Message.DraftChanged({
              draft: {
                from: session.from,
                to,
                point: {
                  x: (100 * (point.x - rect.left)) / rect.width,
                  y: (100 * (point.y - rect.top)) / rect.height,
                },
                reason: reason(session),
              },
            }),
          )
        }
        const finish = (to: string | null) => {
          if (session === undefined) return
          const active = session
          session = undefined
          emit(
            Message.Finished({ from: active.from, to, reason: reason(active) }),
          )
        }
        const cancel = () => finish(null)
        const nearPointer = (event: PointerEvent, from: string) => {
          let closest: Port | undefined
          let distance = radius
          for (const port of measure()) {
            if (!allows(pairs, from, port.key)) continue
            const gap = Math.hypot(
              port.x - event.clientX,
              port.y - event.clientY,
            )
            if (gap > distance || (closest !== undefined && gap === distance))
              continue
            closest = port
            distance = gap
          }
          return closest
        }
        const down = (event: PointerEvent) => {
          if (
            event.button !== 0 ||
            !event.isPrimary ||
            session?.pointer != null
          )
            return
          const port = portAt(event.target)
          const from = port?.dataset['connectKey']
          if (port === null || from === undefined || !canStart(from)) return
          event.preventDefault()
          port.focus({ preventScroll: true })
          session = { from, to: null, pointer: event.pointerId }
          aim(center(port), null)
        }
        const move = (event: PointerEvent) => {
          if (session?.pointer !== event.pointerId) return
          const port = nearPointer(event, session.from)
          aim(port ?? { x: event.clientX, y: event.clientY }, port?.key ?? null)
        }
        const up = (event: PointerEvent) => {
          if (session?.pointer !== event.pointerId) return
          finish(nearPointer(event, session.from)?.key ?? null)
        }
        const pointerCancel = (event: PointerEvent) => {
          if (session?.pointer === event.pointerId) cancel()
        }
        const keyboard = (event: KeyboardEvent) => {
          const port = portAt(event.target)
          if (event.altKey || event.ctrlKey || event.metaKey) return
          if (
            session !== undefined &&
            (port !== null || session.pointer !== null)
          ) {
            if (event.key === 'Tab' || event.key === 'Escape') {
              if (event.key === 'Escape') event.preventDefault()
              cancel()
              return
            }
          }
          if (port === null || session?.pointer != null) return
          if (event.key === 'Enter' || event.key === ' ') {
            const from = port.dataset['connectKey']
            if (from === undefined) return
            if (session === undefined && !canStart(from)) return
            event.preventDefault()
            if (event.repeat) return
            if (session === undefined) {
              session = { from, to: null, pointer: null }
              aim(center(port), null)
            } else if (session.to !== null) {
              finish(session.to)
            }
            return
          }
          const direction = arrows.get(event.key)
          if (session === undefined || direction === undefined) return
          event.preventDefault()
          const { from, to } = session
          const ports = measure()
          const current = ports.find(port => port.key === (to ?? from))
          if (current === undefined) return
          const candidates = ports.filter(port => allows(pairs, from, port.key))
          const next = nearestInDirection(current, candidates, direction)
          if (next !== undefined) aim(next, next.key)
        }
        const focusOut = (event: FocusEvent) => {
          if (
            session?.pointer === null &&
            !(
              event.relatedTarget instanceof Node &&
              root.contains(event.relatedTarget)
            )
          )
            cancel()
        }
        const controller = new AbortController()
        const { signal } = controller
        yield* Effect.acquireRelease(
          Effect.sync(() => {
            root.addEventListener('pointerdown', down, { signal })
            root.addEventListener('focusout', focusOut, { signal })
            doc.addEventListener('pointermove', move, { signal })
            doc.addEventListener('pointerup', up, { signal })
            doc.addEventListener('pointercancel', pointerCancel, { signal })
            doc.addEventListener('keydown', keyboard, { signal })
            doc.defaultView?.addEventListener('blur', cancel, { signal })
          }),
          () => Effect.sync(() => controller.abort()),
        )
        return yield* Stream.runForEach(changes, next =>
          Effect.sync(() => {
            pairs = next.pairs
            radius = next.radius
            if (session !== undefined && !canStart(session.from)) cancel()
          }),
        )
      }),
    ),
)

export const Connect = Html.component({
  name: 'CreaseConnect',
  props: Props,
  model: Schema.NullOr(Draft),
  message: Message,
  events: ConnectEvents,
  restore: false,
}).make({
  init: () => null,
  update: {
    DraftChanged: (_, { draft }) => draft,
    Finished: ($, { from, to, reason }) =>
      to !== null && allows($.props.pairs, from, to)
        ? $.set(null).emit(
            ConnectEvents.RequestedConnection({ from, to, reason }),
          )
        : $.set(null).emit(ConnectEvents.Canceled({ from })),
  },
  parts: (p, draft) => ({
    draft,
    root: p.part('div', element =>
      element.attr('data-slot', 'connect').onMount(
        ObservePorts({
          pairs: p.props.pairs,
          radius: p.props.radius ?? 28,
        }),
      ),
    ),
    port: p.part((element, key: string) => {
      const role =
        draft === null
          ? undefined
          : key === draft.from
            ? 'Source'
            : key === draft.to
              ? 'Target'
              : allows(p.props.pairs, draft.from, key)
                ? 'Candidate'
                : undefined
      return element.attrs({ 'data-connect-key': key, 'data-connect': role })
    }),
  }),
})
