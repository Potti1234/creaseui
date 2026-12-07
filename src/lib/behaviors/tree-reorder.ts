import { Effect, Option, Queue, Schema, Stream } from 'effect'
import * as Mount from 'foldkit/mount'
import { defineMessageUnion } from 'foldkit/message'
import type { Attribute, HtmlBuilder } from 'foldkit/html'

import { bindDrag, createAutoScroll, dragThreshold, isDrag } from './drag'
import { dropIndex } from './reorder'

export const Placement = Schema.Struct({
  id: Schema.String,
  parent: Schema.NullOr(Schema.String),
  before: Schema.NullOr(Schema.String),
})
export type Placement = typeof Placement.Type

type NestedNode = Readonly<{ id: string; isDisabled?: boolean }>
type NestedTreeNode<Item extends NestedNode> = Item &
  Readonly<{ children?: ReadonlyArray<NestedTreeNode<Item>> }>
type SiblingDirection = 'up' | 'down' | 'indent' | 'outdent'

const locateNested = <Item extends NestedNode>(
  items: ReadonlyArray<NestedTreeNode<Item>>,
  id: string,
  parent: string | null = null,
  ancestors: ReadonlyArray<string> = [],
):
  | {
      items: ReadonlyArray<NestedTreeNode<Item>>
      index: number
      parent: string | null
      ancestors: ReadonlyArray<string>
    }
  | undefined => {
  for (const [index, item] of items.entries()) {
    if (item.id === id) return { items, index, parent, ancestors }
    if (item.children !== undefined) {
      const found = locateNested(item.children, id, item.id, [
        ...ancestors,
        item.id,
      ])
      if (found !== undefined) return found
    }
  }
  return undefined
}

/** The sibling-local placement #109 used for keyboard and pointer reordering. */
export const placementFor = <Item extends NestedNode>(
  items: ReadonlyArray<NestedTreeNode<Item>>,
  id: string,
  direction: SiblingDirection,
): Placement | undefined => {
  const current = locateNested(items, id)
  if (current === undefined || current.items[current.index]?.isDisabled) return
  const { index, items: siblings, parent } = current
  const previous = siblings[index - 1]
  switch (direction) {
    case 'up':
      return previous === undefined
        ? undefined
        : { id, parent, before: previous.id }
    case 'down':
      return siblings[index + 1] === undefined
        ? undefined
        : { id, parent, before: siblings[index + 2]?.id ?? null }
    case 'indent':
      return previous === undefined || previous.isDisabled
        ? undefined
        : { id, parent: previous.id, before: null }
    case 'outdent': {
      const sourceParent =
        parent === null ? undefined : locateNested(items, parent)
      return sourceParent === undefined
        ? undefined
        : {
            id,
            parent: sourceParent.parent,
            before: sourceParent.items[sourceParent.index + 1]?.id ?? null,
          }
    }
  }
}

const placeNested = <Item extends NestedNode>(
  items: ReadonlyArray<NestedTreeNode<Item>>,
  placement: Placement,
): ReadonlyArray<NestedTreeNode<Item>> => {
  const source = locateNested(items, placement.id)
  const target =
    placement.parent === null
      ? undefined
      : locateNested(items, placement.parent)
  const moved = source?.items[source.index]
  if (moved === undefined || moved.isDisabled) return items
  if (
    placement.parent !== null &&
    (target === undefined ||
      placement.parent === moved.id ||
      target.ancestors.includes(moved.id))
  )
    return items

  const visit = (
    siblings: ReadonlyArray<NestedTreeNode<Item>>,
    parent: string | null,
  ): ReadonlyArray<NestedTreeNode<Item>> => {
    const next = siblings.flatMap(item => {
      if (item.id === moved.id) return []
      if (item.children === undefined && item.id !== placement.parent)
        return [item]
      const children = visit(item.children ?? [], item.id)
      return [{ ...item, children }]
    })
    if (parent !== placement.parent) return next
    const before = next.findIndex(item => item.id === placement.before)
    next.splice(before < 0 ? next.length : before, 0, moved)
    return next
  }

  return visit(items, null)
}

/* Ports ui-sdk createTreeReorder without its mutable store. Owners keep the
   committed rows; this Model holds only the draft, pointer and a controlled
   proposal waiting for the owner. */

export const Row = Schema.Struct({
  key: Schema.String,
  depth: Schema.Int,
})
export type Row = typeof Row.Type
export type TreeReorderRow = Row

const Rows = Schema.Array(Row)

const Point = Schema.Struct({ x: Schema.Finite, y: Schema.Finite })
type Point = typeof Point.Type
const Size = Schema.Struct({ width: Schema.Finite, height: Schema.Finite })
export const Direction = Schema.Literals(['ltr', 'rtl'])
export type Direction = typeof Direction.Type

const DropAim = Schema.Struct({
  key: Schema.String,
  nest: Schema.Boolean,
  after: Schema.Boolean,
})
type DropAim = typeof DropAim.Type

const Draft = Schema.Struct({
  key: Schema.String,
  keys: Schema.Array(Schema.String),
  rows: Rows,
  origin: Rows,
  pointer: Schema.Boolean,
  aim: Schema.Int,
  moved: Schema.Boolean,
  dropAim: Schema.optionalKey(DropAim),
  focusIndex: Schema.optionalKey(Schema.Int),
})
type Draft = typeof Draft.Type
export type TreeReorderDraft = typeof Draft.Type

const Pointer = Schema.Struct({
  id: Schema.Int,
  key: Schema.String,
  origin: Point,
  at: Point,
  offset: Point,
  size: Size,
  depth: Schema.Int,
  direction: Direction,
  focusIndex: Schema.optionalKey(Schema.Int),
})
type Pointer = typeof Pointer.Type

export const Model = Schema.Struct({
  draft: Schema.Option(Draft),
  pointer: Schema.Option(Pointer),
  pendingRows: Schema.optionalKey(Rows),
})
export type Model = typeof Model.Type

export const init = (): Model => ({
  draft: Option.none(),
  pointer: Option.none(),
})

export const Reason = Schema.Literals(['drag', 'move-key', 'imperative'])
export type Reason = typeof Reason.Type
export type TreeReorderReason = Reason

export const AnnouncementType = Schema.Literals([
  'grab',
  'move',
  'drop',
  'cancel',
])
export type AnnouncementType = typeof AnnouncementType.Type

export type Announcement = Readonly<{
  type: AnnouncementType
  key: string
  label: string
  parent: Option.Option<string>
  level: number
  position: number
  total: number
}>
export type TreeReorderMessage = Announcement

export const OutMessage = defineMessageUnion({
  Announced: { type: AnnouncementType, announcement: Schema.String },
  CommittedRows: {
    rows: Rows,
    key: Schema.String,
    parent: Schema.Option(Schema.String),
    index: Schema.Int,
    reason: Reason,
    announcement: Schema.String,
  },
})
export type OutMessage = typeof OutMessage.Type

const InputFacts = Schema.Struct({
  rows: Rows,
  shown: Schema.Array(Schema.String),
  labels: Schema.Record(Schema.String, Schema.String),
  disabled: Schema.Array(Schema.String),
})
export type InputFacts = typeof InputFacts.Type

/** Data attribute through which the view refreshes row facts for a long-lived input Mount. */
export const inputFactsAttribute = 'data-tree-reorder-facts'

export const Message = defineMessageUnion({
  PressedKey: {
    key: Schema.String,
    pressedKey: Schema.String,
    modified: Schema.Boolean,
    direction: Direction,
    focusIndex: Schema.optionalKey(Schema.Int),
  },
  PressedItem: {
    key: Schema.String,
    pointerId: Schema.Int,
    at: Point,
    offset: Point,
    size: Size,
    depth: Schema.Int,
    direction: Direction,
    focusIndex: Schema.optionalKey(Schema.Int),
    facts: Schema.optionalKey(InputFacts),
  },
  MovedPointer: {
    pointerId: Schema.Int,
    at: Point,
    maybeSlot: Schema.Option(Schema.Int),
    dropAim: Schema.optionalKey(DropAim),
    // Null clears a stale press-time sample: the browser only settles focus
    // onto a pressed inner control after pointerdown, so the move-time sample
    // is the first one that can observe it.
    focusIndex: Schema.optionalKey(Schema.NullOr(Schema.Int)),
    facts: Schema.optionalKey(InputFacts),
  },
  ReleasedPointer: {
    pointerId: Schema.Int,
    dropAim: Schema.optionalKey(DropAim),
    facts: Schema.optionalKey(InputFacts),
  },
  CancelledPointer: {
    pointerId: Schema.Int,
    facts: Schema.optionalKey(InputFacts),
  },
  CancelledTreeReorder: {},
  Swallow: {},
})
export type Message = typeof Message.Type

export const inputFactsOf = (message: Message): InputFacts | undefined =>
  'facts' in message ? message.facts : undefined

export type Place = Readonly<{
  parent: Option.Option<string>
  index: number
}>
export type TreePlace = Place

export type CommitDetails = Readonly<{
  reason: Reason
  key: string
  parent: Option.Option<string>
  index: number
}>

export const Interaction = Schema.Literals(['ui-sdk', 'sibling'])
export type Interaction = typeof Interaction.Type

export type Options = Readonly<{
  value: ReadonlyArray<Row>
  controlled?: boolean
  /** `ui-sdk` is flat-row upstream policy; `sibling` preserves Tree List's
      sibling-local keys and center-drop nesting. */
  interaction?: Interaction
  indent?: number
  maxDepth?: number
  disabled?: (key: string) => boolean
  isShown?: (key: string) => boolean
  label?: (key: string) => string | undefined
  message?: (announcement: Announcement) => string
  canCommit?: (rows: ReadonlyArray<Row>, details: CommitDetails) => boolean
}>
export type TreeReorderOptions = Options

const interactionOf = (options: Options): Interaction =>
  options.interaction ?? 'ui-sdk'

export type FocusTarget = Readonly<{
  key: string
  focusIndex?: number
}>

export type Result = Readonly<{
  model: Model
  outMessages: ReadonlyArray<OutMessage>
  maybeFocus: Option.Option<FocusTarget>
}>

const focusTarget = (draft: Draft): FocusTarget => ({
  key: draft.key,
  ...(draft.focusIndex === undefined ? {} : { focusIndex: draft.focusIndex }),
})

const result = (
  model: Model,
  outMessages: ReadonlyArray<OutMessage> = [],
  maybeFocus: Option.Option<FocusTarget> = Option.none(),
): Result => ({ model, outMessages, maybeFocus })

/** The English messages ui-sdk announces unless customized. */
export const treeReorderMessage = ({
  type,
  label,
  parent,
  level,
  position,
  total,
}: Announcement): string => {
  const at = `level ${level}${Option.isSome(parent) ? ` in ${parent.value}` : ''}, position ${position} of ${total}`
  if (type === 'grab') return `Picked up ${label}, ${at}.`
  if (type === 'move') return `${label}, ${at}.`
  if (type === 'drop') return `Dropped ${label} at ${at}.`
  return `Moved ${label} back to ${at}.`
}

/** The index past the last row under `rows[index]`. */
export const subtreeEnd = (rows: ReadonlyArray<Row>, index: number): number => {
  const depth = rows[index]?.depth
  if (depth === undefined) return index + 1
  let end = index + 1
  while (end < rows.length && (rows[end]?.depth ?? 0) > depth) end++
  return end
}

/** The parent row index of `rows[index]` and its place among the parent's children. */
export const placeOf = (
  rows: ReadonlyArray<Row>,
  index: number,
): Readonly<{ parent: number | undefined; position: number }> => {
  const depth = rows[index]?.depth ?? 0
  let parent: number | undefined
  let position = 0
  for (let i = index - 1; i >= 0 && parent === undefined; i--) {
    const row = rows[i]
    if (row === undefined) continue
    if (row.depth === depth) position++
    else if (row.depth < depth) parent = i
  }
  return { parent, position }
}

/** The depths a block can take between two rows without changing anyone else's parent. */
export const depthRange = (
  above: Row | undefined,
  below: Row | undefined,
  maxDepth = Infinity,
): Readonly<{ min: number; max: number }> => {
  const max = Math.min(maxDepth, above === undefined ? 0 : above.depth + 1)
  const min = below === undefined ? 0 : below.depth
  return { min: Math.min(min, max), max }
}

const blockMaxDepth = (
  rows: ReadonlyArray<Row>,
  keys: ReadonlySet<string>,
  maxDepth: number | undefined,
): number | undefined => {
  if (maxDepth === undefined) return undefined
  const block = rows.filter(row => keys.has(row.key))
  const first = block[0]
  if (first === undefined) return maxDepth
  const below = Math.max(...block.map(row => row.depth)) - first.depth
  return Math.max(0, maxDepth - below)
}

/** The rows with `key`'s whole subtree moved before `before`, or to the end. */
export const movedRows = (
  rows: ReadonlyArray<Row>,
  key: string,
  before: Option.Option<string>,
  depth: number,
): ReadonlyArray<Row> => {
  const from = rows.findIndex(row => row.key === key)
  if (from < 0) return rows
  const end = subtreeEnd(rows, from)
  const source = rows[from]
  if (source === undefined) return rows
  const shift = depth - source.depth
  const block = rows
    .slice(from, end)
    .map(row =>
      shift === 0 ? row : { key: row.key, depth: row.depth + shift },
    )
  const rest = [...rows.slice(0, from), ...rows.slice(end)]
  const at = Option.match(before, {
    onNone: () => rest.length,
    onSome: key => rest.findIndex(row => row.key === key),
  })
  if (at < 0) return rows
  if (shift === 0 && at === from) return rows
  rest.splice(at, 0, ...block)
  return rest
}

const placedRows = (
  rows: ReadonlyArray<Row>,
  key: string,
  before: Option.Option<string>,
  depth: number,
  maxDepth: number | undefined,
): ReadonlyArray<Row> => {
  const from = rows.findIndex(row => row.key === key)
  if (from < 0) return rows
  const block = new Set(
    rows.slice(from, subtreeEnd(rows, from)).map(row => row.key),
  )
  const rest = rows.filter(row => !block.has(row.key))
  const at = Option.match(before, {
    onNone: () => rest.length,
    onSome: key => rest.findIndex(row => row.key === key),
  })
  if (at < 0) return rows
  const range = depthRange(
    rest[at - 1],
    rest[at],
    blockMaxDepth(rows, block, maxDepth),
  )
  return movedRows(
    rows,
    key,
    before,
    Math.max(range.min, Math.min(range.max, depth)),
  )
}

const sameRows = (
  left: ReadonlyArray<Row>,
  right: ReadonlyArray<Row>,
): boolean =>
  left.length === right.length &&
  left.every(
    (row, index) =>
      row.key === right[index]?.key && row.depth === right[index]?.depth,
  )

const unsettledPendingRows = (
  model: Model,
  value: ReadonlyArray<Row>,
): ReadonlyArray<Row> | undefined =>
  model.pendingRows !== undefined && !sameRows(model.pendingRows, value)
    ? model.pendingRows
    : undefined

/** The rows to render: the draft while moving, then a controlled proposal, else the owner's value. */
export const rows = (
  model: Model,
  value: ReadonlyArray<Row>,
): ReadonlyArray<Row> =>
  Option.match(model.draft, {
    onNone: () => unsettledPendingRows(model, value) ?? value,
    onSome: draft => draft.rows,
  })

/** Whether a row is picked up, by itself or under the item that is. */
export const moving = (model: Model, key: string): boolean =>
  Option.exists(model.draft, draft => draft.keys.includes(key))

/** Whether a pointer is dragging the row, by itself or under the item it drags. */
export const dragging = (model: Model, key: string): boolean =>
  Option.exists(model.draft, draft => draft.pointer && draft.keys.includes(key))

const shown = (row: Row, options: Options): boolean =>
  options.isShown?.(row.key) !== false

const slots = (
  draft: Draft,
  options: Options,
): Readonly<{
  others: ReadonlyArray<Row>
  slot: number
  depth: number
}> => {
  const others = draft.rows.filter(
    row => !draft.keys.includes(row.key) && shown(row, options),
  )
  const at = draft.rows.findIndex(row => row.key === draft.key)
  const slot = draft.rows
    .slice(0, Math.max(0, at))
    .filter(row => !draft.keys.includes(row.key) && shown(row, options)).length
  return { others, slot, depth: draft.rows[at]?.depth ?? 0 }
}

const announcement = (
  type: AnnouncementType,
  key: string,
  current: ReadonlyArray<Row>,
  options: Options,
): string => {
  const index = current.findIndex(row => row.key === key)
  if (index < 0) return ''
  const { parent, position } = placeOf(current, index)
  const depth = current[index]?.depth ?? 0
  let total = 0
  for (
    let i = parent === undefined ? 0 : parent + 1;
    i < current.length && (current[i]?.depth ?? 0) >= depth;
    i++
  ) {
    if (current[i]?.depth === depth) total++
  }
  const name = (key: string) => options.label?.(key) ?? key
  const parentKey = parent === undefined ? undefined : current[parent]?.key
  return (options.message ?? treeReorderMessage)({
    type,
    key,
    label: name(key),
    parent: Option.fromUndefinedOr(
      parentKey === undefined ? undefined : name(parentKey),
    ),
    level: depth + 1,
    position: position + 1,
    total,
  })
}

const announced = (
  model: Model,
  type: AnnouncementType,
  key: string,
  current: ReadonlyArray<Row>,
  options: Options,
  maybeFocus: Option.Option<FocusTarget> = Option.none(),
): Result =>
  result(
    model,
    [
      OutMessage.Announced({
        type,
        announcement: announcement(type, key, current, options),
      }),
    ],
    maybeFocus,
  )

const startDraft = (
  model: Model,
  key: string,
  pointer: boolean,
  options: Options,
  focusIndex?: number,
): Option.Option<Model> => {
  const value = options.value
  const index = value.findIndex(row => row.key === key)
  if (
    unsettledPendingRows(model, value) !== undefined ||
    Option.isSome(model.draft) ||
    index < 0 ||
    options.disabled?.(key) === true
  )
    return Option.none()
  const row = value[index]
  if (row === undefined) return Option.none()
  return Option.some({
    ...model,
    draft: Option.some({
      key,
      keys: value.slice(index, subtreeEnd(value, index)).map(row => row.key),
      rows: [...value],
      origin: [...value],
      pointer,
      aim: row.depth,
      moved: false,
      ...(focusIndex === undefined ? {} : { focusIndex }),
    }),
  })
}

/** Picks a row and its whole subtree up, as Space does. */
export const grab = (
  model: Model,
  key: string,
  options: Options,
  focusIndex?: number,
): Result =>
  Option.match(startDraft(model, key, false, options, focusIndex), {
    onNone: () => result(model),
    onSome: next => announced(next, 'grab', key, options.value, options),
  })

const placeDraftRows = (
  model: Model,
  before: Option.Option<string>,
  depth: number,
  options: Options,
): Result =>
  Option.match(model.draft, {
    onNone: () => result(model),
    onSome: draft => {
      const nextRows = placedRows(
        draft.rows,
        draft.key,
        before,
        depth,
        options.maxDepth,
      )
      if (sameRows(nextRows, draft.rows)) return result(model)
      const next = {
        ...model,
        draft: Option.some({ ...draft, rows: [...nextRows], moved: true }),
      }
      return announced(
        next,
        'move',
        draft.key,
        nextRows,
        options,
        draft.pointer ? Option.none() : Option.some(focusTarget(draft)),
      )
    },
  })

const placeSlot = (
  model: Model,
  slot: number,
  depth: number,
  options: Options,
): Result =>
  Option.match(model.draft, {
    onNone: () => result(model),
    onSome: draft => {
      const { others } = slots(draft, options)
      const to = Math.max(0, Math.min(others.length, slot))
      const range = depthRange(
        others[to - 1],
        others[to],
        blockMaxDepth(draft.rows, new Set(draft.keys), options.maxDepth),
      )
      return placeDraftRows(
        model,
        Option.fromUndefinedOr(others[to]?.key),
        Math.max(range.min, Math.min(range.max, depth)),
        options,
      )
    },
  })

/** Moves a draft interactively, or applies a nested Placement in the #109 compatibility API. */
export function place<Item extends NestedNode>(
  items: ReadonlyArray<NestedTreeNode<Item>>,
  placement: Placement,
): ReadonlyArray<NestedTreeNode<Item>>
export function place(
  model: Model,
  slot: number,
  depth: number,
  options: Options,
): Result
export function place<Item extends NestedNode>(
  first: ReadonlyArray<NestedTreeNode<Item>> | Model,
  second: Placement | number,
  third?: number,
  fourth?: Options,
): ReadonlyArray<NestedTreeNode<Item>> | Result {
  const isModel = (
    value: ReadonlyArray<NestedTreeNode<Item>> | Model,
  ): value is Model => !Array.isArray(value)
  // The overloads only admit these two argument shapes.
  if (typeof second === 'number') {
    if (isModel(first) && fourth !== undefined)
      return placeSlot(first, second, third ?? 0, fourth)
    throw new TypeError('place(model, slot, depth, options) needs a model')
  }
  if (isModel(first))
    throw new TypeError('place(items, placement) needs nested items')
  return placeNested(first, second)
}

const restWithout = (
  rows: ReadonlyArray<Row>,
  keys: ReadonlyArray<string>,
): ReadonlyArray<Row> => rows.filter(row => !keys.includes(row.key))

const parentBoundaryBefore = (
  rows: ReadonlyArray<Row>,
  parent: number | undefined,
): string | undefined =>
  parent === undefined ? undefined : rows[subtreeEnd(rows, parent)]?.key

const siblingIndexes = (
  rows: ReadonlyArray<Row>,
  index: number,
): ReadonlyArray<number> => {
  const depth = rows[index]?.depth ?? 0
  const { parent } = placeOf(rows, index)
  const start = parent === undefined ? 0 : parent + 1
  const end = parent === undefined ? rows.length : subtreeEnd(rows, parent)
  const indexes: Array<number> = []
  for (let i = start; i < end; i++) {
    if (rows[i]?.depth === depth) indexes.push(i)
  }
  return indexes
}

const siblingPlacement = (
  draft: Draft,
  direction: SiblingDirection,
  options: Options,
): Readonly<{ before: Option.Option<string>; depth: number }> | undefined => {
  const rows = draft.rows
  const index = rows.findIndex(row => row.key === draft.key)
  const row = rows[index]
  if (row === undefined) return undefined
  const siblings = siblingIndexes(rows, index)
  const position = siblings.indexOf(index)
  const previous = siblings[position - 1]
  const rest = restWithout(rows, draft.keys)
  const endOfParent = (parent: number | undefined) =>
    Option.fromUndefinedOr(parentBoundaryBefore(rest, parent))
  if (direction === 'up') {
    const target = previous === undefined ? undefined : rows[previous]
    return target === undefined
      ? undefined
      : { before: Option.some(target.key), depth: row.depth }
  }
  if (direction === 'down') {
    const next = siblings[position + 1]
    if (next === undefined) return undefined
    const following = siblings[position + 2]
    if (following !== undefined)
      return {
        before: Option.some(rows[following]?.key ?? ''),
        depth: row.depth,
      }
    const parentIndex = placeOf(rows, index).parent
    const sourceParent =
      parentIndex === undefined ? undefined : rows[parentIndex]
    const restParent =
      sourceParent === undefined
        ? undefined
        : rest.findIndex(row => row.key === sourceParent.key)
    return {
      before: endOfParent(
        restParent === undefined || restParent < 0 ? undefined : restParent,
      ),
      depth: row.depth,
    }
  }
  if (direction === 'indent') {
    const target = previous === undefined ? undefined : rows[previous]
    if (
      target === undefined ||
      target.key === undefined ||
      options.disabled?.(target.key) === true
    )
      return undefined
    const restTarget = rest.findIndex(row => row.key === target.key)
    return {
      before: endOfParent(restTarget < 0 ? undefined : restTarget),
      depth: target.depth + 1,
    }
  }
  const parentIndex = placeOf(rows, index).parent
  const parent = parentIndex === undefined ? undefined : rows[parentIndex]
  if (parent === undefined) return undefined
  const restParent = rest.findIndex(row => row.key === parent.key)
  return {
    before: endOfParent(restParent < 0 ? undefined : restParent),
    depth: parent.depth,
  }
}

const siblingDropRows = (
  rows: ReadonlyArray<Row>,
  key: string,
  keys: ReadonlyArray<string>,
  aim: DropAim,
  maxDepth: number | undefined,
): ReadonlyArray<Row> => {
  const rest = restWithout(rows, keys)
  const targetIndex = rest.findIndex(row => row.key === aim.key)
  const target = rest[targetIndex]
  if (target === undefined) return rows
  let before: string | undefined
  let depth = target.depth
  if (aim.nest) {
    before = parentBoundaryBefore(rest, targetIndex)
    depth = target.depth + 1
  } else if (!aim.after) {
    before = target.key
  } else {
    const { parent } = placeOf(rest, targetIndex)
    const end = parent === undefined ? rest.length : subtreeEnd(rest, parent)
    let next: string | undefined
    for (let i = targetIndex + 1; i < end; i++) {
      const row = rest[i]
      if (row === undefined || row.depth < target.depth) break
      if (row.depth === target.depth) {
        next = row.key
        break
      }
    }
    before = next ?? parentBoundaryBefore(rest, parent)
  }
  return placedRows(rows, key, Option.fromUndefinedOr(before), depth, maxDepth)
}

const cleared = (model: Model): Model => ({
  ...model,
  draft: Option.none(),
  pointer: Option.none(),
})

const placeDetails = (
  current: ReadonlyArray<Row>,
  key: string,
): Readonly<{ parent: Option.Option<string>; index: number }> => {
  const index = current.findIndex(row => row.key === key)
  const { parent, position } = placeOf(current, Math.max(0, index))
  return {
    parent: Option.fromUndefinedOr(
      parent === undefined ? undefined : current[parent]?.key,
    ),
    index: Math.max(0, position),
  }
}

const commit = (
  model: Model,
  draft: Draft,
  reason: Reason,
  options: Options,
  refocus: boolean,
): Result => {
  const maybeFocus = refocus ? Option.some(focusTarget(draft)) : Option.none()
  const next = cleared(model)
  const changed = !sameRows(draft.rows, draft.origin)
  if (!changed)
    return announced(next, 'drop', draft.key, draft.rows, options, maybeFocus)
  const details = placeDetails(draft.rows, draft.key)
  if (
    options.canCommit?.(draft.rows, { ...details, reason, key: draft.key }) ===
    false
  )
    return announced(
      next,
      'cancel',
      draft.key,
      options.value,
      options,
      maybeFocus,
    )
  const committed =
    options.controlled === true
      ? { ...next, pendingRows: [...draft.rows] }
      : next
  return result(
    committed,
    [
      OutMessage.CommittedRows({
        rows: [...draft.rows],
        key: draft.key,
        parent: details.parent,
        index: details.index,
        reason,
        announcement: announcement('drop', draft.key, draft.rows, options),
      }),
    ],
    maybeFocus,
  )
}

/** Drops the picked-up row where it is, committing the draft. */
export const drop = (
  model: Model,
  options: Options,
  reason: 'drag' | 'move-key' = 'move-key',
  refocus = true,
): Result =>
  Option.match(model.draft, {
    onNone: () => result(cleared(model)),
    onSome: draft => commit(model, draft, reason, options, refocus),
  })

/** Puts the picked-up row back where it was. */
export const cancel = (
  model: Model,
  options: Options,
  refocus = true,
): Result =>
  Option.match(model.draft, {
    onNone: () => result(cleared(model)),
    onSome: draft =>
      announced(
        cleared(model),
        'cancel',
        draft.key,
        options.value,
        options,
        !draft.pointer && refocus
          ? Option.some(focusTarget(draft))
          : Option.none(),
      ),
  })

/** Moves a row and its descendants before `before`, or to the end, at the nearest fitting depth. */
export const move = (
  model: Model,
  key: string,
  before: Option.Option<string>,
  depth: number,
  options: Options,
): Result => {
  const nextRows = placedRows(
    options.value,
    key,
    before,
    depth,
    options.maxDepth,
  )
  if (sameRows(nextRows, options.value)) return result(model)
  const details = placeDetails(nextRows, key)
  if (
    options.canCommit?.(nextRows, {
      ...details,
      reason: 'imperative',
      key,
    }) === false
  )
    return result(model)
  return result(
    options.controlled === true
      ? { ...cleared(model), pendingRows: [...nextRows] }
      : cleared(model),
    [
      OutMessage.CommittedRows({
        rows: [...nextRows],
        key,
        parent: details.parent,
        index: details.index,
        reason: 'imperative',
        announcement: announcement('drop', key, nextRows, options),
      }),
    ],
  )
}

/** Resolves a controlled proposal with the owner's authoritative rows. */
export const settle = (model: Model): Model => {
  if (model.pendingRows === undefined) return model
  const { pendingRows: _pendingRows, ...rest } = model
  return rest
}

/** Replaces the owner's rows, rebasing an in-flight draft or dropping it when its root disappears. */
export const setRows = (
  model: Model,
  now: ReadonlyArray<Row>,
  options: Omit<Options, 'value'>,
): Model => {
  if (model.pendingRows !== undefined) return settle(model)
  const draft = Option.getOrUndefined(model.draft)
  if (draft === undefined) return model
  const index = now.findIndex(row => row.key === draft.key)
  if (index < 0) return cleared(model)
  const keys = now.slice(index, subtreeEnd(now, index)).map(row => row.key)
  if (!draft.moved)
    return {
      ...model,
      draft: Option.some({ ...draft, keys, rows: [...now], origin: [...now] }),
    }
  const present = new Set(now.map(row => row.key))
  const at = draft.rows.findIndex(row => row.key === draft.key)
  const before = draft.rows
    .slice(Math.max(0, at))
    .find(
      row =>
        present.has(row.key) &&
        !draft.keys.includes(row.key) &&
        !keys.includes(row.key),
    )
  const rebased = placedRows(
    now,
    draft.key,
    Option.fromUndefinedOr(before?.key),
    draft.rows[at]?.depth ?? 0,
    options.maxDepth,
  )
  return {
    ...model,
    draft: Option.some({
      ...draft,
      keys,
      rows: [...rebased],
      origin: [...now],
    }),
  }
}

/** Resolves a row keypress to a fact for `update`, or none when reordering does not handle it. */
export const keydown = (
  model: Model,
  event: Readonly<{
    key: string
    itemKey: string
    direction?: Direction
    altKey?: boolean
    ctrlKey?: boolean
    metaKey?: boolean
  }>,
): Option.Option<Message> => {
  const modified =
    event.altKey === true || event.ctrlKey === true || event.metaKey === true
  if (Option.isNone(model.draft))
    return !modified && (event.key === ' ' || event.key === 'Enter')
      ? Option.some(
          Message.PressedKey({
            key: event.itemKey,
            pressedKey: event.key,
            modified,
            direction: event.direction ?? 'ltr',
          }),
        )
      : Option.none()
  return Option.some(
    Message.PressedKey({
      key: event.itemKey,
      pressedKey: event.key,
      modified,
      direction: event.direction ?? 'ltr',
    }),
  )
}

const pressKey = (
  model: Model,
  key: string,
  pressedKey: string,
  modified: boolean,
  direction: Direction,
  options: Options,
  focusIndex?: number,
): Result => {
  if (Option.isNone(model.draft))
    return !modified && (pressedKey === ' ' || pressedKey === 'Enter')
      ? grab(model, key, options, focusIndex)
      : result(model)
  const draft = model.draft.value
  if (draft.pointer) return result(model)
  if (pressedKey === 'Tab') return cancel(model, options, false)
  if (pressedKey === ' ' || pressedKey === 'Enter')
    return drop(model, options, 'move-key')
  if (pressedKey === 'Escape') return cancel(model, options)
  if (modified) return result(model)
  if (interactionOf(options) === 'sibling') {
    const movement =
      pressedKey === 'ArrowUp'
        ? 'up'
        : pressedKey === 'ArrowDown'
          ? 'down'
          : pressedKey === 'ArrowRight'
            ? direction === 'rtl'
              ? 'outdent'
              : 'indent'
            : pressedKey === 'ArrowLeft'
              ? direction === 'rtl'
                ? 'indent'
                : 'outdent'
              : undefined
    if (movement === undefined) return result(model)
    const target = siblingPlacement(draft, movement, options)
    return target === undefined
      ? result(model)
      : placeDraftRows(model, target.before, target.depth, options)
  }
  const { slot, depth, others } = slots(draft, options)
  if (pressedKey === 'ArrowUp' || pressedKey === 'ArrowDown')
    return place(
      model,
      slot + (pressedKey === 'ArrowUp' ? -1 : 1),
      draft.aim,
      options,
    )
  if (pressedKey === 'Home' || pressedKey === 'End')
    return place(
      model,
      pressedKey === 'Home' ? 0 : others.length,
      draft.aim,
      options,
    )
  const inward =
    pressedKey === (direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight')
  const outward =
    pressedKey === (direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft')
  if (!inward && !outward) return result(model)
  const moved = place(model, slot, depth + (inward ? 1 : -1), options)
  const nextDraft = Option.getOrUndefined(moved.model.draft)
  return nextDraft === undefined || moved.model === model
    ? moved
    : {
        ...moved,
        model: {
          ...moved.model,
          draft: Option.some({
            ...nextDraft,
            aim: slots(nextDraft, options).depth,
          }),
        },
      }
}

const releasePointer = (
  model: Model,
  options: Options,
  finalAim?: DropAim,
): Result =>
  Option.match(model.draft, {
    onNone: () => result(cleared(model)),
    onSome: draft => {
      if (!draft.pointer) return result(cleared(model))
      if (interactionOf(options) !== 'sibling')
        return commit(model, draft, 'drag', options, true)
      const aim = finalAim ?? draft.dropAim
      const nextRows =
        aim === undefined
          ? draft.rows
          : siblingDropRows(
              draft.rows,
              draft.key,
              draft.keys,
              aim,
              options.maxDepth,
            )
      return commit(
        model,
        { ...draft, rows: nextRows, moved: !sameRows(nextRows, options.value) },
        'drag',
        options,
        true,
      )
    },
  })

const clearPendingWhenCaughtUp = (model: Model, options: Options): Model =>
  model.pendingRows !== undefined && sameRows(model.pendingRows, options.value)
    ? settle(model)
    : model

export const update = (
  initialModel: Model,
  message: Message,
  options: Options,
): Result => {
  const model = clearPendingWhenCaughtUp(initialModel, options)
  const pointer = Option.getOrUndefined(model.pointer)
  switch (message._tag) {
    case 'PressedKey':
      return pressKey(
        model,
        message.key,
        message.pressedKey,
        message.modified,
        message.direction,
        options,
        message.focusIndex,
      )
    case 'PressedItem':
      return pointer !== undefined ||
        unsettledPendingRows(model, options.value) !== undefined ||
        Option.isSome(model.draft) ||
        options.disabled?.(message.key) === true
        ? result(model)
        : result({
            ...model,
            pointer: Option.some({
              id: message.pointerId,
              key: message.key,
              origin: message.at,
              at: message.at,
              offset: message.offset,
              size: message.size,
              depth: message.depth,
              direction: message.direction,
              ...(message.focusIndex === undefined
                ? {}
                : { focusIndex: message.focusIndex }),
            }),
          })
    case 'MovedPointer': {
      if (pointer?.id !== message.pointerId) return result(model)
      const sampled: Pointer = (() => {
        if (message.focusIndex === undefined) return pointer
        const { focusIndex: _stale, ...withoutFocus } = pointer
        return message.focusIndex === null
          ? withoutFocus
          : { ...withoutFocus, focusIndex: message.focusIndex }
      })()
      const tracked = {
        ...model,
        pointer: Option.some({ ...sampled, at: message.at }),
      }
      const isDragging = Option.exists(model.draft, draft => draft.pointer)
      const dx = message.at.x - pointer.origin.x
      const dy = message.at.y - pointer.origin.y
      if (!isDragging && !isDrag(dx, dy)) return result(tracked)
      const picked = isDragging
        ? result(tracked)
        : Option.match(
            startDraft(tracked, sampled.key, true, options, sampled.focusIndex),
            {
              onNone: () => result(cleared(tracked)),
              onSome: next =>
                announced(next, 'grab', pointer.key, options.value, options),
            },
          )
      const activeDraft = Option.getOrUndefined(picked.model.draft)
      if (activeDraft === undefined) return picked
      if (interactionOf(options) === 'sibling') {
        const { dropAim: _dropAim, ...withoutAim } = activeDraft
        return {
          ...picked,
          model: {
            ...picked.model,
            draft: Option.some(
              message.dropAim === undefined
                ? withoutAim
                : { ...withoutAim, dropAim: message.dropAim },
            ),
          },
        }
      }
      const slot = Option.getOrUndefined(message.maybeSlot)
      if (slot === undefined) return picked
      const sideways =
        (message.at.x - pointer.origin.x) *
        (pointer.direction === 'rtl' ? -1 : 1)
      const startDepth =
        options.value.find(row => row.key === pointer.key)?.depth ??
        pointer.depth
      const depth =
        startDepth + Math.round(sideways / Math.max(1, options.indent ?? 24))
      const moved = place(picked.model, slot, depth, options)
      return {
        ...moved,
        outMessages: [...picked.outMessages, ...moved.outMessages],
      }
    }
    case 'ReleasedPointer':
      return pointer?.id === message.pointerId
        ? releasePointer(model, options, message.dropAim)
        : result(model)
    case 'CancelledPointer':
      return pointer?.id === message.pointerId
        ? cancel(model, options)
        : result(model)
    case 'CancelledTreeReorder':
      return cancel(model, options, false)
    case 'Swallow':
      return result(model)
  }
}

export type Preview<Key extends string> = Readonly<{
  key: Key
  count?: number
  x: number
  y: number
  width: number
  height: number
}>

/** The floating copy's geometry while `preview` is enabled by the caller. */
export const preview = (model: Model): Option.Option<Preview<string>> =>
  Option.flatMap(model.pointer, pointer => {
    const draft = Option.getOrUndefined(model.draft)
    if (draft?.pointer !== true || draft.key !== pointer.key)
      return Option.none()
    const count = draft.keys.length
    return Option.some({
      key: pointer.key,
      ...(count > 1 ? { count } : {}),
      x: pointer.at.x - pointer.offset.x,
      y: pointer.at.y - pointer.offset.y,
      width: pointer.size.width,
      height: pointer.size.height,
    })
  })

/** Attributes for a caller-rendered fixed-position drag preview. */
export const previewAttributes = <Msg>(
  preview: Pick<Preview<string>, 'x' | 'y' | 'width' | 'count'>,
  h: HtmlBuilder<Msg>,
  decoration?: Readonly<Record<string, string>>,
): ReadonlyArray<Attribute<Msg>> => {
  const count = String(preview.count ?? 1)
  return [
    h.AriaHidden(true),
    h.Inert(true),
    h.DataAttribute('drag-count', count),
    h.Style({
      ...decoration,
      '--drag-count': count,
      position: 'fixed',
      pointerEvents: 'none',
      left: `${preview.x}px`,
      top: `${preview.y}px`,
      width: `${preview.width}px`,
    }),
  ]
}

type InputMessage =
  | typeof Message.PressedItem.Type
  | typeof Message.MovedPointer.Type
  | typeof Message.ReleasedPointer.Type
  | typeof Message.CancelledPointer.Type

export const focusableSelector =
  'a[href],button,input:not([type="hidden"]),select,textarea,iframe,summary,[contenteditable]:not([contenteditable="false"]),[tabindex]'

/** The descendant focusable's index inside a row, matching ui-sdk beta.13. */
export const focusableIndex = (
  root: Element,
  active: Element | null,
): number | undefined => {
  if (active === null || !root.contains(active)) return undefined
  const index = [...root.querySelectorAll(focusableSelector)].indexOf(active)
  return index < 0 ? undefined : index
}

/** The descendant focusable at `index`, if it still exists after a move. */
export const focusableAt = (
  root: Element,
  index: number | undefined,
): HTMLElement | undefined =>
  index === undefined
    ? undefined
    : [...root.querySelectorAll<HTMLElement>(focusableSelector)][index]

const surfaceSelector = '[data-tree-reorder-surface]'
const keySelector = '[data-tree-reorder-key]'
const rowSelector = '[data-tree-reorder-row]'

const owned = (surface: Element, element: Element): boolean =>
  element.closest(surfaceSelector) === surface

const itemsIn = (surface: Element): ReadonlyArray<Element> =>
  [...surface.querySelectorAll(keySelector)].filter(item =>
    owned(surface, item),
  )

const rowElement = (item: Element): Element =>
  item.querySelector(rowSelector) ?? item

const isRtl = (element: Element): boolean =>
  element.ownerDocument.defaultView?.getComputedStyle(element).direction ===
  'rtl'

const slotAt = (surface: Element, source: Element, at: Point): number => {
  const sourceKey = source.getAttribute('data-tree-reorder-key')
  // Compare current keys rather than the pressed element identity: an unkeyed
  // row node can be reused for a sibling while the draft reorders rows.
  const others = itemsIn(surface).filter(
    item =>
      item.getAttribute('data-tree-reorder-key') !== sourceKey &&
      !source.contains(item) &&
      !item.hasAttribute('data-tree-reorder-moving'),
  )
  return dropIndex(
    others.map(item => {
      const rect = rowElement(item).getBoundingClientRect()
      return rect.top + rect.height / 2
    }),
    at.y,
  )
}

const dropAimAt = (
  surface: Element,
  source: Element,
  at: Point,
): DropAim | undefined => {
  const targetRow = surface.ownerDocument
    .elementFromPoint(at.x, at.y)
    ?.closest(rowSelector)
  const target = targetRow?.closest(keySelector)
  const key = target?.getAttribute('data-tree-reorder-key')
  if (
    !(targetRow instanceof Element) ||
    !(target instanceof Element) ||
    key === null ||
    key === undefined ||
    source.contains(target) ||
    !owned(surface, target)
  )
    return undefined
  const rect = targetRow.getBoundingClientRect()
  const middle =
    at.y > rect.top + rect.height / 3 && at.y < rect.bottom - rect.height / 3
  return {
    key,
    nest: middle && !target.hasAttribute('data-tree-reorder-disabled'),
    after: at.y >= rect.top + rect.height / 2,
  }
}

const inputFacts = (surface: Element): InputFacts | undefined => {
  const encoded = surface.getAttribute(inputFactsAttribute)
  if (encoded === null) return undefined
  try {
    const decoded: unknown = JSON.parse(encoded)
    return Schema.is(InputFacts)(decoded) ? decoded : undefined
  } catch {
    return undefined
  }
}

const withInputFacts = <MessageType extends InputMessage>(
  surface: Element,
  message: MessageType,
): MessageType => {
  const facts = inputFacts(surface)
  return facts === undefined ? message : { ...message, facts }
}

const bindInput = (surface: Element, send: (message: InputMessage) => void) => {
  const doc = surface.ownerDocument
  const root = new AbortController()
  let stopTracking: (() => void) | undefined

  const itemOf = (target: EventTarget | null): HTMLElement | undefined => {
    if (!(target instanceof Element)) return undefined
    const item = target.closest(keySelector)
    return item instanceof HTMLElement &&
      owned(surface, item) &&
      !item.hasAttribute('data-tree-reorder-disabled')
      ? item
      : undefined
  }

  const track = (item: HTMLElement, down: PointerEvent) => {
    const { pointerId } = down
    const moved = (at: Point) =>
      send(
        withInputFacts(
          surface,
          Message.MovedPointer({
            pointerId,
            at,
            maybeSlot: Option.some(slotAt(surface, item, at)),
            focusIndex:
              focusableIndex(item, item.ownerDocument.activeElement) ?? null,
            ...(() => {
              const dropAim = dropAimAt(surface, item, at)
              return dropAim === undefined ? {} : { dropAim }
            })(),
          }),
        ),
      )
    let at = { x: down.clientX, y: down.clientY }
    const scroller = surface.hasAttribute('data-tree-reorder-auto-scroll')
      ? createAutoScroll(doc, {
          ignore: () => item,
          onScroll: () => moved(at),
        })
      : undefined
    return bindDrag(item, down, {
      threshold: dragThreshold,
      // Capture retargets even a click that never becomes a drag to the outer
      // treeitem, bypassing the row content's own activation handlers.
      capture: false,
      cancelOnEscape: true,
      onMove: sample => {
        at = { x: sample.x, y: sample.y }
        sample.event.preventDefault()
        scroller?.update(at.x, at.y)
        moved(at)
      },
      onEnd: (event, cancelled) => {
        scroller?.stop()
        stopTracking = undefined
        const endAt = { x: event.clientX, y: event.clientY }
        const dropAim = dropAimAt(surface, item, endAt)
        send(
          withInputFacts(
            surface,
            cancelled
              ? Message.CancelledPointer({ pointerId })
              : Message.ReleasedPointer({
                  pointerId,
                  ...(dropAim === undefined ? {} : { dropAim }),
                }),
          ),
        )
      },
    })
  }

  const onPointerDown = (event: Event) => {
    if (
      !(event instanceof PointerEvent) ||
      stopTracking !== undefined ||
      event.defaultPrevented ||
      event.button !== 0 ||
      !event.isPrimary
    )
      return
    const item = itemOf(event.target)
    const key = item?.getAttribute('data-tree-reorder-key')
    if (item === undefined || key == null) return
    const rect = rowElement(item).getBoundingClientRect()
    const depth = Number(item.getAttribute('data-tree-reorder-depth') ?? 0)
    send(
      withInputFacts(
        surface,
        Message.PressedItem({
          key,
          pointerId: event.pointerId,
          at: { x: event.clientX, y: event.clientY },
          offset: { x: event.clientX - rect.left, y: event.clientY - rect.top },
          size: { width: rect.width, height: rect.height },
          depth: Number.isInteger(depth) ? depth : 0,
          direction: isRtl(item) ? 'rtl' : 'ltr',
          ...(() => {
            const focusIndex = focusableIndex(
              item,
              item.ownerDocument.activeElement,
            )
            return focusIndex === undefined ? {} : { focusIndex }
          })(),
        }),
      ),
    )
    stopTracking = track(item, event)
  }

  surface.addEventListener('pointerdown', onPointerDown, {
    signal: root.signal,
  })
  return () => {
    root.abort()
    stopTracking?.()
  }
}

/** Tracks pointer facts on a surface marked with `data-tree-reorder-surface`. */
export const TrackInput = Mount.defineStream('TrackTreeReorderInput', {
  messages: [
    Message.PressedItem,
    Message.MovedPointer,
    Message.ReleasedPointer,
    Message.CancelledPointer,
  ],
  execute: ({ element }) =>
    Stream.callback<InputMessage>(queue =>
      Effect.acquireRelease(
        Effect.sync(() =>
          bindInput(element, message => Queue.offerUnsafe(queue, message)),
        ),
        cleanup => Effect.sync(cleanup),
      ).pipe(Effect.andThen(Effect.never)),
    ),
})
