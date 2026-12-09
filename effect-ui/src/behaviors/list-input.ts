import { Command, UiSchema } from 'effect/ui'
import { Html, HtmlCommand } from 'effect/ui/html'
import { Schema } from 'effect'

export type ListInputColumnWidth = {
  readonly type: 'pixel' | 'proportional'
  readonly value: number
}

export const resolveColumnTrack = (width?: ListInputColumnWidth): string =>
  width?.type === 'pixel'
    ? `${Math.max(0, width.value)}px`
    : `minmax(140px, ${Math.max(0, width?.value ?? 1)}fr)`

export const moveListInputItem = <T>(
  items: readonly T[],
  from: number,
  to: number,
): readonly T[] => {
  if (
    from < 0 ||
    from >= items.length ||
    to < 0 ||
    to >= items.length ||
    from === to
  )
    return items
  const next = [...items]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

/** An item by its name and 1-based position. */
export type ListInputItemArgs = {
  readonly item: string
  readonly position: number
}
/** A 1-based position in a list of `count` items. */
export type ListInputPositionArgs = {
  readonly position: number
  readonly count: number
}
/** An item by its name that is already at the start or end of the list. */
export type ListInputEdgeArgs = {
  readonly item: string
  readonly edge: 'first' | 'last'
}
const text = <Args>() =>
  Schema.declare(
    (value: unknown): value is (args: Args) => string =>
      typeof value === 'function',
  )

/** The English announcements of adding, removing and reordering items. */
export const defaultListInputBehaviorLabels = {
  addedText: ({ item, position }: ListInputItemArgs) =>
    `Added ${item} ${position}.`,
  removedText: ({ item, position }: ListInputItemArgs) =>
    `Removed ${item} ${position}.`,
  grabbedText: ({ item, position }: ListInputItemArgs) =>
    `Grabbed ${item} ${position}. Use the arrow keys to move, Space or Enter to drop, or Escape to cancel.`,
  movedText: ({
    item,
    position,
    count,
  }: ListInputItemArgs & ListInputPositionArgs) =>
    `Moved ${item} to position ${position} of ${count}.`,
  blockedText: ({ item, edge }: ListInputEdgeArgs) =>
    `This ${item} is already ${edge}.`,
  droppedText: ({ position, count }: ListInputPositionArgs) =>
    `Dropped at position ${position} of ${count}.`,
  cancelledText: 'Reordering cancelled.',
}
type BehaviorLabels = typeof defaultListInputBehaviorLabels

const Add = Html.ref('CreaseListInputAdd', 'button')
const Remove = Html.ref('CreaseListInputRemove', 'button')
const Reorder = Html.ref('CreaseListInputReorder', 'button')

const Cases = {
  Added: {},
  Removed: { key: Schema.String },
  Reordered: { from: Schema.Number, to: Schema.Number },
}
const Events = UiSchema.TaggedEnum(Cases)
const Message = UiSchema.TaggedEnum({
  Add: {},
  Remove: { key: Schema.String },
  Toggle: { key: Schema.String },
  Move: { key: Schema.String, direction: Schema.Literals([-1, 1]) },
  Cancel: { key: Schema.String },
})

const labelsOf = (props: {
  readonly [K in keyof BehaviorLabels]?: BehaviorLabels[K] | undefined
}): BehaviorLabels => {
  const fallback = defaultListInputBehaviorLabels
  return {
    addedText: props.addedText ?? fallback.addedText,
    removedText: props.removedText ?? fallback.removedText,
    grabbedText: props.grabbedText ?? fallback.grabbedText,
    movedText: props.movedText ?? fallback.movedText,
    blockedText: props.blockedText ?? fallback.blockedText,
    droppedText: props.droppedText ?? fallback.droppedText,
    cancelledText: props.cancelledText ?? fallback.cancelledText,
  }
}

export const ListInputBehavior = Html.component({
  name: 'CreaseListInput',
  props: Schema.Struct({
    keys: Schema.Array(Schema.String),
    itemName: Schema.optional(Schema.String),
    disabled: Schema.optional(Schema.Boolean),
    reorderable: Schema.optional(Schema.Boolean),
    canAdd: Schema.optional(Schema.Boolean),
    /** Announced after adding an item, from its name and 1-based position. */
    addedText: Schema.optional(text<ListInputItemArgs>()),
    /** Announced after removing an item, from its name and 1-based position. */
    removedText: Schema.optional(text<ListInputItemArgs>()),
    /** Announced when an item is grabbed, from its name and 1-based position. */
    grabbedText: Schema.optional(text<ListInputItemArgs>()),
    /** Announced when an item moves, from its name, new 1-based position and the count. */
    movedText:
      Schema.optional(text<ListInputItemArgs & ListInputPositionArgs>()),
    /** Announced when an item is already first or last. */
    blockedText: Schema.optional(text<ListInputEdgeArgs>()),
    /** Announced when a grabbed item is dropped, from its 1-based position and the count. */
    droppedText: Schema.optional(text<ListInputPositionArgs>()),
    /** Announced when keyboard reordering is cancelled. */
    cancelledText: Schema.optional(Schema.String),
  }),
  model: Schema.Struct({
    draft: Schema.NullOr(
      Schema.Struct({ key: Schema.String, index: Schema.Number }),
    ),
    announcement: Schema.String,
  }),
  message: Message,
  events: Events,
}).make({
  init: () => ({ draft: null, announcement: '' }),
  update: {
    Add: $ =>
      $.props.disabled || $.props.canAdd === false
        ? $.model
        : $.evolve({
            announcement: labelsOf($.props).addedText({
              item: $.props.itemName ?? 'item',
              position: $.props.keys.length + 1,
            }),
          }).emit(Events.Added()),
    Remove: ($, { key }) => {
      const index = $.props.keys.indexOf(key)
      if ($.props.disabled || index < 0) return $.model
      const neighbor = $.props.keys[index + 1] ?? $.props.keys[index - 1]
      return $.evolve({
        draft: null,
        announcement: labelsOf($.props).removedText({
          item: $.props.itemName ?? 'item',
          position: index + 1,
        }),
      })
        .emit(Events.Removed({ key }))
        .run(
          HtmlCommand.Focus.make({
            ref: neighbor === undefined ? Add : Remove.at(neighbor),
          }).pipe(Command.asNoop),
        )
    },
    Toggle: ($, { key }) => {
      const from = $.props.keys.indexOf(key)
      if (from < 0 || $.props.disabled || !$.props.reorderable) return $.model
      const draft = $.model.draft
      if (draft?.key !== key) {
        return $.evolve({
          draft: { key, index: from },
          announcement: labelsOf($.props).grabbedText({
            item: $.props.itemName ?? 'item',
            position: from + 1,
          }),
        })
      }
      const to = draft.index
      const next = $.evolve({
        draft: null,
        announcement: labelsOf($.props).droppedText({
          position: to + 1,
          count: $.props.keys.length,
        }),
      })
      return from === to
        ? next
        : next
            .emit(Events.Reordered({ from, to }))
            .run(
              HtmlCommand.Focus.make({ ref: Reorder.at(key) }).pipe(
                Command.asNoop,
              ),
            )
    },
    Move: ($, { key, direction }) => {
      const from = $.props.keys.indexOf(key)
      if (from < 0 || $.props.disabled || !$.props.reorderable) return $.model
      const draft = $.model.draft?.key === key ? $.model.draft : null
      const to = (draft?.index ?? from) + direction
      if (to < 0 || to >= $.props.keys.length)
        return $.evolve({
          announcement: labelsOf($.props).blockedText({
            item: $.props.itemName ?? 'item',
            edge: direction < 0 ? 'first' : 'last',
          }),
        })
      const announcement = labelsOf($.props).movedText({
        item: $.props.itemName ?? 'item',
        position: to + 1,
        count: $.props.keys.length,
      })
      return draft !== null
        ? $.evolve({ draft: { key, index: to }, announcement })
        : $.evolve({ announcement })
            .emit(Events.Reordered({ from, to }))
            .run(
              HtmlCommand.Focus.make({ ref: Reorder.at(key) }).pipe(
                Command.asNoop,
              ),
            )
    },
    Cancel: ($, { key }) =>
      $.model.draft?.key !== key
        ? $.model
        : $.evolve({
            draft: null,
            announcement: labelsOf($.props).cancelledText,
          }),
  },
  parts: (p, model) => {
    const draft = model.draft
    const order =
      draft === null
        ? p.props.keys
        : moveListInputItem(
            p.props.keys,
            p.props.keys.indexOf(draft.key),
            draft.index,
          )
    return {
      draftKey: draft?.key,
      announcement: model.announcement,
      order,
      add: p.part('button', element =>
        element.ref(Add).on('click', Message.Add()),
      ),
      remove: p.part(
        'button',
        (element, key: string, allowed: () => boolean = () => true) =>
          element
            .ref(Remove.at(key))
            .on('click', () =>
              allowed() ? Message.Remove({ key }) : undefined,
            ),
      ),
      reorder: p.part('button', (element, key: string) =>
        element
          .ref(Reorder.at(key))
          .on('click', Message.Toggle({ key }))
          .on('blur', Message.Cancel({ key }))
          .on(
            'keydown',
            ({ key: pressed }) =>
              pressed === 'ArrowUp' || pressed === 'ArrowDown'
                ? Message.Move({
                    key,
                    direction: pressed === 'ArrowUp' ? -1 : 1,
                  })
                : pressed === 'Escape' && draft?.key === key
                  ? Message.Cancel({ key })
                  : undefined,
            { preventDefault: true },
          ),
      ),
    }
  },
})
