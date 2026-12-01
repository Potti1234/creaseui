import { Command, Mount, UiSchema } from '@effect/ui'
import { Html, HtmlCommand } from '@effect/ui/html'
import { Effect, Queue, Schema, Stream } from 'effect'

import { Badge, Button, Icon, Input, Select } from '#components'

const laneNames = {
  backlog: 'Backlog',
  progress: 'In progress',
  review: 'Review',
  done: 'Done',
} as const
const Lane = Schema.Literals(['backlog', 'progress', 'review', 'done'])
type Lane = typeof Lane.Type
const Kind = Schema.Literals(['card', 'lane'])
const cardData = [
  [
    'backlog',
    'usage-analytics',
    'Usage analytics for admin roles',
    'Reporting',
    'MC',
    4,
  ],
  [
    'backlog',
    'bulk-import',
    'Bulk import wizard for inventory',
    'Feature',
    'IN',
    2,
  ],
  [
    'backlog',
    'empty-state',
    'Empty state for archived projects',
    'Design',
    'JP',
    1,
  ],
  [
    'progress',
    'keyboard-shortcuts',
    'Keyboard shortcuts for the board',
    'Feature',
    'AS',
    6,
  ],
  [
    'progress',
    'migration-retries',
    'Migration retries on large accounts',
    'Bug',
    'IN',
    3,
  ],
  [
    'progress',
    'notification-prefs',
    'Granular notification preferences',
    'Feature',
    'MC',
    5,
  ],
  [
    'review',
    'session-timeline',
    'Session timeline for audit log',
    'Reporting',
    'AS',
    2,
  ],
  [
    'review',
    'regression-test',
    'Regression test for invite flow',
    'QA',
    'JP',
    1,
  ],
  [
    'done',
    'compact-density',
    'Compact density for list views',
    'Design',
    'MC',
    8,
  ],
  ['done', 'webhook-replay', 'Webhook replay tooling', 'Ops', 'IN', 2],
  ['done', 'staging-refresh', 'Staging environment refresh', 'Ops', 'AS', 1],
] as const
const Card = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  tag: Schema.String,
  owner: Schema.String,
  comments: Schema.Number,
})
const Board = Schema.Struct({
  order: Schema.Array(Lane),
  lanes: Schema.Record(Lane, Schema.Array(Card)),
})
type Board = typeof Board.Type
const Grip = Html.ref('ShowcaseKanbanGrip', 'button')
const cardsIn = (lane: Lane): readonly (typeof Card.Type)[] =>
  cardData
    .filter(entry => entry[0] === lane)
    .map(([, id, title, tag, owner, comments]) => ({
      id: `card-${id}`,
      title,
      tag,
      owner,
      comments,
    }))
const initialBoard: Board = {
  order: Lane.literals,
  lanes: {
    backlog: cardsIn('backlog'),
    progress: cardsIn('progress'),
    review: cardsIn('review'),
    done: cardsIn('done'),
  },
}
const Placement = {
  kind: Kind,
  id: Schema.String,
  lane: Lane,
  before: Schema.NullOr(Schema.String),
}
const Moving = Schema.Struct({ kind: Kind, id: Schema.String, original: Board })
const Message = UiSchema.TaggedEnum({
  Dropped: Placement,
  Keyed: { kind: Kind, id: Schema.String, key: Schema.String },
  Filtered: { owner: Schema.String },
  ToggledAssignees: { open: Schema.Boolean },
  StartedTask: {},
  ChangedTitle: { value: Schema.String },
  AddedTask: {},
})
type Message = typeof Message.Type
type Drop = Omit<Extract<Message, { _tag: 'Dropped' }>, '_tag'>

const locateCard = (board: Board, id: string) =>
  board.order.find(lane => board.lanes[lane].some(card => card.id === id))

const canReceive = (board: Board, id: string, lane: Lane) =>
  lane !== 'progress' ||
  board.lanes.progress.filter(card => card.id !== id).length < 3

const move = (board: Board, { kind, id, lane, before }: Drop): Board => {
  if (kind === 'lane') {
    if (!Schema.is(Lane)(id) || id === lane) return board
    const order = board.order.filter(key => key !== id)
    order.splice(board.order.indexOf(lane), 0, id)
    return { ...board, order }
  }
  const from = locateCard(board, id)
  const card =
    from === undefined
      ? undefined
      : board.lanes[from].find(item => item.id === id)
  if (
    from === undefined ||
    card === undefined ||
    before === id ||
    !canReceive(board, id, lane)
  )
    return board
  const source = board.lanes[from].filter(item => item.id !== id)
  const target = from === lane ? source : [...board.lanes[lane]]
  const index = target.findIndex(item => item.id === before)
  target.splice(index === -1 ? target.length : index, 0, card)
  return { ...board, lanes: { ...board.lanes, [from]: source, [lane]: target } }
}

const keyboardPlacement = (
  board: Board,
  moving: typeof Moving.Type,
  key: string,
): Drop | undefined => {
  const { id, kind } = moving
  const direction = key === 'ArrowLeft' || key === 'ArrowUp' ? -1 : 1
  if (kind === 'lane') {
    const index = board.order.findIndex(lane => lane === id)
    const lane = board.order[index + direction]
    return lane === undefined ? undefined : { kind, id, lane, before: null }
  }
  const lane = locateCard(board, id)
  if (lane === undefined) return
  if (key === 'ArrowLeft' || key === 'ArrowRight') {
    const ordered = direction === -1 ? [...board.order].reverse() : board.order
    const target = ordered
      .slice(ordered.indexOf(lane) + 1)
      .find(item => canReceive(board, id, item))
    return target === undefined
      ? undefined
      : { kind, id, lane: target, before: null }
  }
  const cards = board.lanes[lane]
  const index = cards.findIndex(card => card.id === id)
  if (cards[index + direction] === undefined) return
  return {
    kind,
    id,
    lane,
    before: cards[index + (direction === -1 ? -1 : 2)]?.id ?? null,
  }
}

const TrackDrag = Mount.makeStream(
  'TrackShowcaseKanban',
  { args: {} },
  (root: HTMLDivElement) =>
    Stream.callback<Message>(queue =>
      Effect.gen(function* () {
        const owner = root.ownerDocument
        const view = owner.defaultView
        if (view === null) return
        const frame = view.frameElement
        const viewport = frame?.ownerDocument.defaultView ?? view
        let animation: number | undefined
        let cursor = { x: 0, y: 0 }
        let pointer:
          | {
              id: number
              x: number
              y: number
              kind: Drop['kind']
              item: string
              source: HTMLElement
            }
          | undefined
        let ghost: HTMLElement | undefined
        let highlighted: HTMLElement | undefined
        let target: Drop | undefined
        const clear = () => {
          if (animation !== undefined) viewport.cancelAnimationFrame(animation)
          animation = undefined
          ghost?.remove()
          highlighted?.removeAttribute('data-kanban-drop')
          pointer?.source.removeAttribute('data-kanban-dragging')
          if (pointer !== undefined && root.hasPointerCapture(pointer.id))
            root.releasePointerCapture(pointer.id)
          ghost = undefined
          highlighted = undefined
          pointer = undefined
          target = undefined
        }
        const down = (event: PointerEvent) => {
          if (
            pointer !== undefined ||
            event.button !== 0 ||
            !(event.target instanceof Element)
          )
            return
          const handle = event.target.closest<HTMLElement>('[data-kanban-grip]')
          const item = handle?.dataset.kanbanGrip
          if (handle === null || item === undefined) return
          const kind = handle.dataset.kanbanKind === 'lane' ? 'lane' : 'card'
          const source =
            kind === 'lane'
              ? handle.closest<HTMLElement>('[data-kanban-lane]')
              : handle
          if (source === null) return
          pointer = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            kind,
            item,
            source,
          }
        }
        const position = (x: number, y: number) => {
          if (pointer === undefined || ghost === undefined) return
          ghost.style.transform = `translate(${x + 10}px, ${y + 10}px)`
          const at = owner.elementFromPoint(x, y)
          const laneNode = at?.closest<HTMLElement>('[data-kanban-lane]')
          const lane = laneNode?.dataset.kanbanLane
          const cardNode = at?.closest<HTMLElement>('[data-transfer-key]')
          const card = cardNode?.dataset.transferKey
          const rejected =
            pointer.kind === 'card' &&
            laneNode?.dataset.kanbanFull === 'true' &&
            pointer.source.closest('[data-kanban-lane]') !== laneNode
          const next =
            laneNode !== undefined &&
            laneNode !== null &&
            root.contains(laneNode) &&
            Schema.is(Lane)(lane) &&
            !rejected
              ? laneNode
              : undefined
          if (next !== highlighted) {
            highlighted?.removeAttribute('data-kanban-drop')
            next?.setAttribute('data-kanban-drop', '')
            highlighted = next
          }
          const nextCard = cardNode?.nextElementSibling as
            | HTMLElement
            | null
            | undefined
          const box = cardNode?.getBoundingClientRect()
          const before =
            box === undefined || pointer.kind === 'lane'
              ? null
              : y > box.y + box.height / 2
                ? (nextCard?.dataset.transferKey ?? null)
                : (card ?? null)
          target =
            next === undefined || !Schema.is(Lane)(lane)
              ? undefined
              : { kind: pointer.kind, id: pointer.item, lane, before }
        }
        const scroll = () => {
          const edge = 72
          const bounds = root.getBoundingClientRect()
          const offset = frame?.getBoundingClientRect().top ?? 0
          const bottomEdge = viewport.innerHeight - edge
          if (
            cursor.y > bottomEdge &&
            bounds.bottom + offset > viewport.innerHeight
          )
            viewport.scrollBy(0, Math.min(20, (cursor.y - bottomEdge) / 3))
          else if (cursor.y < edge && bounds.top + offset < 0)
            viewport.scrollBy(0, -Math.min(20, (edge - cursor.y) / 3))
          const location = frame?.getBoundingClientRect()
          position(
            cursor.x - (location?.left ?? 0),
            cursor.y - (location?.top ?? 0),
          )
          animation = viewport.requestAnimationFrame(scroll)
        }
        const moved = (event: PointerEvent) => {
          if (pointer === undefined || event.pointerId !== pointer.id) return
          const { clientX, clientY } = event
          const location = frame?.getBoundingClientRect()
          cursor = {
            x: clientX + (location?.left ?? 0),
            y: clientY + (location?.top ?? 0),
          }
          if (ghost === undefined) {
            if (Math.hypot(clientX - pointer.x, clientY - pointer.y) < 6) return
            root.setPointerCapture(event.pointerId)
            pointer.source.setAttribute('data-kanban-dragging', '')
            ghost = pointer.source.cloneNode(true) as HTMLElement
            ghost.removeAttribute('id')
            ghost.removeAttribute('data-kanban-dragging')
            ghost
              .querySelectorAll('[id]')
              .forEach(node => node.removeAttribute('id'))
            ghost.setAttribute('aria-hidden', 'true')
            ghost.inert = true
            ghost.classList.add('showcase-kanban-ghost')
            ghost.style.width = `${pointer.source.getBoundingClientRect().width}px`
            owner.body.append(ghost)
            animation = viewport.requestAnimationFrame(scroll)
          }
          position(clientX, clientY)
        }
        const up = (event: PointerEvent) => {
          if (pointer?.id !== event.pointerId) return
          if (ghost !== undefined && target !== undefined)
            Queue.offerUnsafe(queue, Message.Dropped(target))
          clear()
        }
        yield* Effect.acquireRelease(
          Effect.sync(() => {
            const events = new AbortController()
            const { signal } = events
            root.addEventListener('pointerdown', down, { signal })
            owner.addEventListener('pointermove', moved, { signal })
            owner.addEventListener('pointerup', up, { signal })
            owner.addEventListener(
              'pointercancel',
              event => {
                if (pointer?.id === event.pointerId) clear()
              },
              { signal },
            )
            root.addEventListener(
              'lostpointercapture',
              event => {
                if (pointer?.id === event.pointerId && event.target === root)
                  clear()
              },
              { signal },
            )
            return events
          }),
          events =>
            Effect.sync(() => {
              events.abort()
              clear()
            }),
        )
        return yield* Effect.never
      }),
    ),
)

const keys = new Set([
  ' ',
  'Enter',
  'Escape',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
])
const owners = ['All assignees', 'AS', 'IN', 'JP', 'MC'].map(owner => ({
  value: owner,
  label: owner,
}))

export const ShowcaseKanban = Html.component({
  name: 'ShowcaseKanban',
  model: Schema.Struct({
    board: Board,
    moving: Schema.NullOr(Moving),
    announcement: Schema.String,
    owner: Schema.String,
    ownersOpen: Schema.Boolean,
    newTask: Schema.NullOr(Schema.String),
    nextTask: Schema.Number,
  }),
  message: Message,
}).make({
  init: () => ({
    board: initialBoard,
    moving: null,
    announcement: '',
    owner: 'All assignees',
    ownersOpen: false,
    newTask: null,
    nextTask: 1,
  }),
  update: {
    Dropped: ($, drop) => {
      const board = move($.model.board, drop)
      return board === $.model.board
        ? $
        : $.evolve({
            board,
            moving: null,
            announcement:
              drop.kind === 'lane'
                ? 'Column reordered.'
                : `Task moved to ${laneNames[drop.lane]}.`,
          })
    },
    Keyed: ($, { kind, id, key }) => {
      const { moving, board } = $.model
      if (key === ' ' || key === 'Enter')
        return moving?.id === id
          ? $.evolve({ moving: null, announcement: 'Dropped.' })
          : $.evolve({
              moving: { id, kind, original: board },
              announcement:
                'Picked up. Use arrow keys to move, Enter to drop, or Escape to cancel.',
            })
      if (moving?.id !== id) return $
      if (key === 'Escape')
        return $.evolve({
          moving: null,
          board: moving.original,
          announcement: 'Move cancelled.',
        }).run(
          HtmlCommand.Focus.make({ ref: Grip.at(id) }).pipe(Command.asNoop),
        )
      const placement = keyboardPlacement(board, moving, key)
      return placement === undefined
        ? $
        : $.evolve({
            board: move(board, placement),
            announcement: `Moved to ${laneNames[placement.lane]}.`,
          }).run(
            HtmlCommand.Focus.make({ ref: Grip.at(id) }).pipe(Command.asNoop),
          )
    },
    Filtered: ($, { owner }) => $.evolve({ owner, ownersOpen: false }),
    ToggledAssignees: ($, { open }) => $.evolve({ ownersOpen: open }),
    StartedTask: $ =>
      $.evolve({ newTask: $.model.newTask === null ? '' : null }),
    ChangedTitle: ($, { value }) => $.evolve({ newTask: value }),
    AddedTask: $ => {
      const title = $.model.newTask?.trim()
      if (!title) return $
      const { board, nextTask } = $.model
      return $.evolve({
        board: {
          ...board,
          lanes: {
            ...board.lanes,
            backlog: [
              ...board.lanes.backlog,
              {
                id: `card-new-${nextTask}`,
                title,
                tag: 'Feature',
                owner: 'MC',
                comments: 0,
              },
            ],
          },
        },
        newTask: null,
        moving: null,
        nextTask: nextTask + 1,
        owner: 'All assignees',
        announcement: 'Added to Backlog.',
      })
    },
  },
  view: (h, model) => {
    const dragAttrs = (kind: Drop['kind'], id: string) => ({
      'data-kanban-grip': id,
      'data-kanban-kind': kind,
      'aria-pressed': String(model.moving?.id === id),
      'aria-roledescription': 'draggable',
    })
    const onKey =
      (kind: Drop['kind'], id: string) =>
      ({ key }: { key: string }) =>
        key === ' ' ||
        key === 'Enter' ||
        (model.moving?.id === id && keys.has(key))
          ? Message.Keyed({ kind, id, key })
          : undefined
    return h.div
      .class('grid min-w-0 gap-4 showcase-kanban')
      .attrs({ 'data-showcase-block': 'kanban', 'data-transfer-surface': '' })
      .onMount(TrackDrag())
      .children(
        h.div
          .class('flex flex-wrap items-center justify-between gap-2')
          .children(
            h.div
              .class('grid gap-1')
              .children(
                h.h1.class('text-lg font-semibold').children('Sprint board'),
                h.p
                  .class('text-sm text-muted-foreground')
                  .children(
                    'Drag tasks between columns to update their status.',
                  ),
              ),
            h.div.class('flex flex-wrap items-center gap-2').children(
              Select(h, {
                key: 'assignees',
                ariaLabel: 'Filter by assignee',
                props: {
                  open: model.ownersOpen,
                  value: model.owner,
                  items: owners,
                  modal: false,
                  alignItemWithTrigger: false,
                  positionMethod: 'fixed',
                },
                onEmit: {
                  Picked: ({ value }) =>
                    typeof value === 'string'
                      ? Message.Filtered({ owner: value })
                      : undefined,
                  RequestedOpen: () => Message.ToggledAssignees({ open: true }),
                  RequestedClose: () =>
                    Message.ToggledAssignees({ open: false }),
                  Settled: () => undefined,
                },
              }),
              Button(h, {
                size: 'sm',
                onPress: Message.StartedTask(),
              }).children(model.newTask === null ? 'New task' : 'Cancel'),
            ),
          ),
        model.newTask === null
          ? undefined
          : h.form
              .class('flex flex-wrap items-end gap-2')
              .on('submit', Message.AddedTask(), { preventDefault: true })
              .children(
                Input(h, {
                  id: 'kanban-new-task',
                  label: 'Task title',
                  props: { value: model.newTask },
                  onUpdate: ({ value }) => Message.ChangedTitle({ value }),
                }),
                Button(h, {
                  type: 'submit',
                  size: 'sm',
                  disabled: model.newTask.trim() === '',
                }).children('Add task'),
              ),
        h.div.class('grid min-w-0 gap-3 showcase-kanban-lanes').children(
          model.board.order.map(lane => {
            const cards = model.board.lanes[lane].filter(
              card =>
                model.owner === 'All assignees' || model.owner === card.owner,
            )
            return h.section
              .key(lane)
              .class(
                'min-w-0 rounded-xl border border-transparent bg-muted/70 p-3',
              )
              .attrs({
                role: 'group',
                'aria-label': laneNames[lane],
                'data-kanban-lane': lane,
                'data-kanban-full': String(
                  lane === 'progress' && model.board.lanes[lane].length >= 3,
                ),
              })
              .children(
                h.header
                  .class('mb-3 flex items-center justify-between gap-2')
                  .children(
                    h.h2
                      .class('min-w-0 text-sm font-semibold')
                      .children(laneNames[lane]),
                    h.div.class('flex items-center gap-2').children(
                      Badge(h, {
                        variant: 'secondary',
                        children: [String(cards.length)],
                      }),
                      h.button
                        .ref(Grip.at(lane))
                        .class(
                          'grid size-8 touch-none cursor-grab place-items-center rounded-md hover:bg-background focus-visible:outline-2 focus-visible:outline-ring',
                        )
                        .attrs({
                          ...dragAttrs('lane', lane),
                          type: 'button',
                          'aria-label': `Reorder ${laneNames[lane]} column`,
                        })
                        .on('keydown', onKey('lane', lane), {
                          preventDefault: true,
                        })
                        .children(
                          Icon(h, {
                            name: 'grip-vertical',
                            size: 'sm',
                            rotation: 90,
                          }),
                        ),
                    ),
                  ),
                h.div.class('grid min-w-0 gap-2').children(
                  cards.map(card =>
                    h.button
                      .key(card.id)
                      .ref(Grip.at(card.id))
                      .class(
                        'grid w-full min-w-0 touch-none cursor-grab gap-2 rounded-lg border bg-card p-3 text-start text-card-foreground shadow-sm select-none hover:border-ring/50 focus-visible:outline-2 focus-visible:outline-ring',
                      )
                      .attrs({
                        ...dragAttrs('card', card.id),
                        type: 'button',
                        'data-transfer-key': card.id,
                        'aria-label': card.title,
                      })
                      .on('keydown', onKey('card', card.id), {
                        preventDefault: true,
                      })
                      .children(
                        h.span
                          .class(
                            'flex min-w-0 items-center justify-between gap-1',
                          )
                          .children(
                            Badge(h, {
                              variant:
                                card.tag === 'Bug' ? 'destructive' : 'outline',
                              children: [card.tag],
                            }),
                            Icon(h, { name: 'grip-vertical', size: 'sm' }),
                          ),
                        h.span
                          .class('wrap-anywhere text-sm font-medium')
                          .children(card.title),
                        h.span
                          .class(
                            'flex items-center justify-between gap-1 text-xs text-muted-foreground',
                          )
                          .children(
                            card.owner,
                            h.span
                              .class('inline-flex items-center gap-1')
                              .children(
                                Icon(h, {
                                  name: 'message-circle',
                                  size: 'sm',
                                }),
                                String(card.comments),
                              ),
                          ),
                      ),
                  ),
                ),
              )
          }),
        ),
        h.p
          .class('sr-only')
          .attr('role', 'status')
          .children(model.announcement),
      )
  },
})
