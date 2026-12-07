/* Ported from Meta Astryx TreeList (packages/core/src/TreeList/ + hooks/useTreeFocus.ts) —
   expansion overrides, roving tabindex, and the APG tree keyboard model
   (arrows, Home/End, Enter/Space activation, 500ms typeahead buffer) adapted
   to foldkit's model/update/command structure. */

import { Effect, Option, Schema as S } from 'effect'
import type { Update } from 'foldkit'
import * as Command from 'foldkit/command'
import * as Dom from 'foldkit/dom'
import type { Html } from 'foldkit/html'
import { defineMessageUnion } from 'foldkit/message'
import { afterCommit } from 'foldkit/render'
import * as Announce from '@/lib/behaviors/announce'
import * as Parts from '@/lib/behaviors/parts'
import * as TreeReorder from '@/lib/behaviors/tree-reorder'
import * as TreeCollection from '@/lib/behaviors/tree-collection'
import * as Typeahead from '@/lib/behaviors/typeahead'

export { prepareAnnouncements } from '@/lib/behaviors/announce'

export type TreeListDensity = 'compact' | 'balanced' | 'spacious'
export type TreeListVariant = 'lineGuides' | 'noGuides'

/** Renderable row content: a node or plain text. */
export type TreeListContent = Html | string

/** Recursive item configuration, mirroring astryx's `TreeListItemData`.
    `label` is `Html | string` at render time; typeahead matches on
    `typeaheadText` (default: `label` when it is a string).
    `onSelect: true` marks the row actionable (astryx `onClick`): activation
    reports `OutMessage.SelectedItem` for the parent to fold. */
export type TreeListItemData = Readonly<{
  id: string
  label: TreeListContent
  typeaheadText?: string
  description?: string
  startContent?: TreeListContent
  endContent?: TreeListContent
  children?: ReadonlyArray<TreeListItemData>
  onSelect?: boolean
  href?: string
  target?: string
  isDisabled?: boolean
  isSelected?: boolean
  isExpanded?: boolean
}>

export const Model = S.Struct({
  id: S.String,
  /** Per-item expansion override, keyed by item id. Resolution:
      `expanded(item) = overrides[id] ?? item.isExpanded === true` — astryx's
      props-seed + override map. */
  expandedOverrides: S.Record(S.String, S.Boolean),
  /** The roving tab stop's item id. `none` falls back to the seeded tabbable
      item (first selected, else first enabled) — the same repair the DOM
      hook performs on mount. */
  focusedId: S.Option(S.String),
  typeahead: Typeahead.Model,
  reorder: TreeReorder.Model,
  /** Uncontrolled committed row order. Controlled owners instead apply
      TreeReordered and pass their updated items back in. */
  reorderedRows: S.optional(S.Array(TreeReorder.Row)),
  /** Version protecting the zero-delay controlled proposal settle. */
  reorderVersion: S.Int,
  announcer: Announce.Model,
})
export type Model = typeof Model.Type

const TypeaheadCandidate = S.Struct({
  id: S.String,
  label: S.String,
  isDisabled: S.Boolean,
  hasChildren: S.Boolean,
  hasInnerAction: S.Boolean,
  isExpanded: S.Boolean,
})

export const Message = defineMessageUnion({
  Ignored: {},
  GotTreeReorderMessage: {
    message: TreeReorder.Message,
    rows: S.Array(TreeReorder.Row),
    shown: S.Array(S.String),
    labels: S.Record(S.String, S.String),
    disabled: S.Array(S.String),
    controlled: S.Boolean,
  },
  ToggledTreeListItem: { id: S.String, isExpanded: S.Boolean },
  FocusedTreeListItem: { id: S.String },
  MovedTreeListFocus: { id: S.String },
  PressedTreeListItemAction: { id: S.String },
  RequestedTreeListItemActivation: { id: S.String },
  AppliedTreeListTypeahead: {
    key: S.String,
    candidates: S.Array(TypeaheadCandidate),
  },
  CompletedFocusTreeListItem: {},
  CompletedClickTreeListItemAction: {},
  GotTypeaheadMessage: { message: Typeahead.Message },
  GotAnnouncementMessage: { message: Announce.Message },
  CompletedTreeReorderSettle: { version: S.Int },
})
export type Message = typeof Message.Type

export const OutMessage = defineMessageUnion({
  SelectedTreeListItem: { id: S.String },
  TreeReordered: {
    rows: S.Array(TreeReorder.Row),
    key: S.String,
    parent: S.Option(S.String),
    index: S.Int,
    reason: TreeReorder.Reason,
    announcement: S.String,
  },
  ReorderAnnouncement: {
    type: TreeReorder.AnnouncementType,
    announcement: S.String,
  },
})
export type OutMessage = typeof OutMessage.Type

export type InitConfig = Readonly<{
  id: string
  expandedIds?: ReadonlyArray<string>
}>

export const init = (config: InitConfig): Model => ({
  id: config.id,
  expandedOverrides: Object.fromEntries(
    (config.expandedIds ?? []).map(id => [id, true]),
  ),
  focusedId: Option.none(),
  typeahead: Typeahead.init(),
  reorder: TreeReorder.init(),
  reorderVersion: 0,
  announcer: Announce.init(),
})

// ---------------------------------------------------------------------------
// Pure helpers shared by view (resolving keydown intents) and tests.
// ---------------------------------------------------------------------------

export const rowsFromItems = (
  items: ReadonlyArray<TreeListItemData>,
  depth = 0,
): ReadonlyArray<TreeReorder.Row> =>
  items.flatMap(item => [
    { key: item.id, depth },
    ...rowsFromItems(item.children ?? [], depth + 1),
  ])

type ItemNode = Readonly<{
  item: Omit<TreeListItemData, 'children'>
  hadChildren: boolean
  children: Array<ItemNode>
}>

const materializeItems = (
  nodes: ReadonlyArray<ItemNode>,
): ReadonlyArray<TreeListItemData> =>
  nodes.map(node => ({
    ...node.item,
    ...(node.hadChildren || node.children.length > 0
      ? { children: materializeItems(node.children) }
      : {}),
  }))

/** Rebuilds nested item data from flat ui-sdk rows. Item payloads come from
    the current input, so labels and actions stay parent-owned. */
export const itemsFromRows = (
  rows: ReadonlyArray<TreeReorder.Row>,
  items: ReadonlyArray<TreeListItemData>,
): ReadonlyArray<TreeListItemData> => {
  const sources = new Map<string, TreeListItemData>()
  const collect = (list: ReadonlyArray<TreeListItemData>) => {
    for (const item of list) {
      if (!sources.has(item.id)) sources.set(item.id, item)
      collect(item.children ?? [])
    }
  }
  collect(items)
  const roots: Array<ItemNode> = []
  const stack: Array<Readonly<{ depth: number; node: ItemNode }>> = []
  for (const row of rows) {
    const source = sources.get(row.key)
    if (source === undefined) continue
    const { children: sourceChildren, ...item } = source
    const node: ItemNode = {
      item,
      hadChildren: sourceChildren !== undefined,
      children: [],
    }
    while (
      stack.length > 0 &&
      (stack[stack.length - 1]?.depth ?? 0) >= row.depth
    )
      stack.pop()
    const parent = stack[stack.length - 1]?.node
    if (parent === undefined || row.depth === 0) roots.push(node)
    else parent.children.push(node)
    stack.push({ depth: row.depth, node })
  }
  return materializeItems(roots)
}

/** Committed flat rows for the current input. Rows for removed items drop out;
    rows for newly supplied items append in their input order. */
export const committedRows = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
): ReadonlyArray<TreeReorder.Row> => {
  const base = rowsFromItems(items)
  if (model.reorderedRows === undefined) return base
  const valid = new Set(base.map(row => row.key))
  const retained = model.reorderedRows.filter(row => valid.has(row.key))
  const retainedKeys = new Set(retained.map(row => row.key))
  return [...retained, ...base.filter(row => !retainedKeys.has(row.key))]
}

/** Items in the draft or committed row order. */
export const reorderedItems = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
): ReadonlyArray<TreeListItemData> =>
  itemsFromRows(
    TreeReorder.rows(model.reorder, committedRows(items, model)),
    items,
  )

const collectReorderFacts = (
  items: ReadonlyArray<TreeListItemData>,
  into: Readonly<{
    labels: Record<string, string>
    disabled: Array<string>
  }>,
) => {
  for (const item of items) {
    into.labels[item.id] = itemText(item) || item.id
    if (item.isDisabled === true) into.disabled.push(item.id)
    collectReorderFacts(item.children ?? [], into)
  }
}

export type ReorderFacts = Readonly<{
  rows: ReadonlyArray<TreeReorder.Row>
  shown: ReadonlyArray<string>
  labels: Record<string, string>
  disabled: ReadonlyArray<string>
  controlled: boolean
}>

/** Serializable facts the view supplies with every TreeReorder message. */
export const reorderFacts = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
  controlled: boolean,
): ReorderFacts => {
  const labels: Record<string, string> = {}
  const disabled: Array<string> = []
  collectReorderFacts(items, { labels, disabled })
  return {
    rows: committedRows(items, model),
    shown: visibleItems(reorderedItems(items, model), model).map(
      item => item.id,
    ),
    labels,
    disabled,
    controlled,
  }
}

export const wrapTreeReorderMessage = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
  controlled: boolean,
  message: TreeReorder.Message,
): Message => {
  const live = TreeReorder.inputFactsOf(message)
  const facts = reorderFacts(items, model, controlled)
  return Message.GotTreeReorderMessage({
    message,
    rows: live?.rows ?? facts.rows,
    shown: live?.shown ?? facts.shown,
    labels: live?.labels ?? facts.labels,
    disabled: live?.disabled ?? facts.disabled,
    controlled,
  })
}

export const TrackTreeReorderInput = TreeReorder.TrackInput

export const reorderInputFactsAttribute = TreeReorder.inputFactsAttribute

export const isItemReordering = (model: Model, id: string): boolean =>
  TreeReorder.moving(model.reorder, id)

export const isItemReorderDragging = (model: Model, id: string): boolean =>
  TreeReorder.dragging(model.reorder, id)

export const isReorderActive = (model: Model): boolean =>
  Option.isSome(model.reorder.draft)

/** Whether a collapsed branch must render open so the row moving beneath it stays visible. */
export const hasReorderingDescendant = (
  model: Model,
  item: TreeListItemData,
): boolean =>
  (item.children ?? []).some(
    child =>
      isItemReordering(model, child.id) ||
      hasReorderingDescendant(model, child),
  )

export const reorderTabMessage = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
  controlled: boolean,
): Message =>
  wrapTreeReorderMessage(
    items,
    model,
    controlled,
    TreeReorder.Message.PressedKey({
      key: Option.getOrElse(model.focusedId, () => ''),
      pressedKey: 'Tab',
      modified: false,
      direction: 'ltr',
    }),
  )

export const cancelTreeReorderMessage = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
  controlled: boolean,
): Message =>
  wrapTreeReorderMessage(
    items,
    model,
    controlled,
    TreeReorder.Message.CancelledTreeReorder(),
  )

export const reorderKey = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
  key: string,
  modifiers: Readonly<{
    shiftKey: boolean
    ctrlKey: boolean
    altKey: boolean
    metaKey: boolean
  }>,
  direction: 'ltr' | 'rtl',
  controlled = false,
): Option.Option<Message> => {
  if (modifiers.altKey || modifiers.ctrlKey || modifiers.metaKey)
    return Option.none()
  if (key === 'Tab') return Option.none()
  const active = isReorderActive(model)
  // Tree List keeps plain Space for branch expansion and activation. The
  // ui-sdk pickup gesture enters through Shift+Space here; once picked up,
  // the behavior owns the same keys as upstream.
  if (!active && !(key === ' ' && modifiers.shiftKey)) return Option.none()
  const id = Option.getOrUndefined(model.focusedId)
  if (
    id === undefined ||
    (!active &&
      !visibleItems(reorderedItems(items, model), model).some(
        item => item.id === id && !item.isDisabled,
      ))
  )
    return Option.none()
  return Option.map(
    TreeReorder.keydown(model.reorder, {
      key,
      itemKey: id,
      direction,
      altKey: modifiers.altKey,
      ctrlKey: modifiers.ctrlKey,
      metaKey: modifiers.metaKey,
    }),
    message => wrapTreeReorderMessage(items, model, controlled, message),
  )
}

export const isItemExpanded = (item: TreeListItemData, model: Model): boolean =>
  model.expandedOverrides[item.id] ?? item.isExpanded === true

export const hasChildren = (item: TreeListItemData): boolean =>
  item.children !== undefined && item.children.length > 0

export const isItemActionable = (item: TreeListItemData): boolean =>
  item.href !== undefined || item.onSelect === true

export type VisibleItem = Readonly<{
  id: string
  level: number
  isDisabled: boolean
  isExpanded: boolean
  hasChildren: boolean
  hasInnerAction: boolean
}>

const visibleRows = (items: ReadonlyArray<TreeListItemData>, model: Model) =>
  TreeCollection.visibleTreeRowsBy(
    items,
    item => item.id,
    item => isItemExpanded(item, model) || hasReorderingDescendant(model, item),
  )

const toVisibleItem = (
  { item, level }: TreeCollection.TreeRow<string, TreeListItemData>,
  model: Model,
): VisibleItem => ({
  id: item.id,
  level,
  isDisabled: item.isDisabled === true,
  isExpanded: hasChildren(item) && isItemExpanded(item, model),
  hasChildren: hasChildren(item),
  hasInnerAction: isItemActionable(item),
})

/** Items in rendered (visible) order: a parent's children appear only while
    it is expanded — the same list the DOM hook queries via
    `[role="treeitem"]`. */
export const visibleItems = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
): ReadonlyArray<VisibleItem> =>
  visibleRows(items, model).map(row => toVisibleItem(row, model))

/** astryx's seed: first selected enabled item in document order, else first
    enabled, else first item. Children walk unconditionally — the seed is
    independent of expansion. */
export const findInitialTabbableId = (
  items: ReadonlyArray<TreeListItemData>,
): string | undefined => {
  let firstEnabled: string | undefined
  const walk = (list: ReadonlyArray<TreeListItemData>): string | undefined => {
    for (const item of list) {
      if (item.isSelected === true && item.isDisabled !== true) {
        return item.id
      }
      if (firstEnabled === undefined && item.isDisabled !== true) {
        firstEnabled = item.id
      }
      if (item.children !== undefined && item.children.length > 0) {
        const selected = walk(item.children)
        if (selected !== undefined) {
          return selected
        }
      }
    }
    return undefined
  }
  return walk(items) ?? firstEnabled ?? items[0]?.id
}

/** The id that carries tabindex=0 this render: the model's focus when it is
    still visible, else the seeded tabbable. */
export const tabbableId = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
): string | undefined => {
  const visible = visibleItems(items, model)
  const focused = Option.getOrUndefined(model.focusedId)
  if (focused !== undefined && visible.some(item => item.id === focused)) {
    return focused
  }
  return (
    findInitialTabbableId(items) ?? visible.find(item => !item.isDisabled)?.id
  )
}

const NAVIGATION_KEYS: ReadonlySet<string> = new Set([
  'ArrowDown',
  'ArrowUp',
  'ArrowRight',
  'ArrowLeft',
  'Home',
  'End',
  'Enter',
  ' ',
])

const itemText = (item: TreeListItemData): string =>
  item.typeaheadText ?? (typeof item.label === 'string' ? item.label : '')

export const itemDomId = (treeId: string, itemId: string): string => {
  const separator = '-item-'
  const prefix = treeId + separator
  // Keep legacy IDs when the first separator identifies the tree boundary
  // and the result is outside the framed part namespace.
  if (
    !treeId.startsWith('part:') &&
    !/\s/.test(treeId) &&
    prefix.indexOf(separator) === treeId.length
  ) {
    return prefix + Parts.idPart(itemId)
  }
  return Parts.keyedPartId(treeId, 'item', itemId)
}

export const itemActionDomId = (treeId: string, itemId: string): string =>
  Parts.keyedPartId(treeId, 'action', itemId)

export const itemLabelDomId = (treeId: string, itemId: string): string =>
  Parts.keyedPartId(treeId, 'label', itemId)

export const itemDescriptionDomId = (treeId: string, itemId: string): string =>
  Parts.keyedPartId(treeId, 'description', itemId)

// ---------------------------------------------------------------------------
// Keyboard resolution — pure so the view only ships the resolved intent.
// ---------------------------------------------------------------------------

export type TreeKeyIntent =
  | Readonly<{ _tag: 'move'; id: string }>
  | Readonly<{ _tag: 'toggle'; id: string }>
  | Readonly<{ _tag: 'activate'; id: string }>
  | Readonly<{
      _tag: 'typeahead'
      key: string
      candidates: ReadonlyArray<typeof TypeaheadCandidate.Type>
    }>
  | Readonly<{ _tag: 'none' }>

/** Next enabled item in `dir` order from `start` (clamp, no wrap). */
const enabledFrom = (
  visible: ReadonlyArray<VisibleItem>,
  start: number,
  dir: 1 | -1,
): string | undefined => {
  for (let i = start; i >= 0 && i < visible.length; i += dir) {
    const candidate = visible[i]
    if (candidate !== undefined && !candidate.isDisabled) {
      return candidate.id
    }
  }
  return undefined
}

/** Translates a physical keypress into the resolved intent — the same
    branches as astryx's `useTreeFocus` (clamp at ends, tree semantics on
    ArrowLeft/Right, Enter/Space activation, printable-key typeahead). */
export const resolveKey = (
  items: ReadonlyArray<TreeListItemData>,
  model: Model,
  key: string,
  modifiers: Readonly<{ ctrlKey: boolean; metaKey: boolean; altKey: boolean }>,
  direction: 'ltr' | 'rtl',
): TreeKeyIntent => {
  const visible = visibleRows(items, model).map(row => ({
    ...toVisibleItem(row, model),
    parent: row.parent,
    item: row.item,
  }))
  if (visible.length === 0) {
    return { _tag: 'none' }
  }
  const focused = Option.getOrUndefined(model.focusedId)
  const currentIndex = visible.findIndex(item => item.id === focused)
  const current = currentIndex >= 0 ? visible[currentIndex] : undefined

  if (Typeahead.isTypeaheadKey(key, modifiers)) {
    return {
      _tag: 'typeahead',
      key,
      candidates: visible.map(item => ({
        id: item.id,
        label: itemText(item.item),
        isDisabled: item.isDisabled,
        hasChildren: item.hasChildren,
        hasInnerAction: item.hasInnerAction,
        isExpanded: item.isExpanded,
      })),
    }
  }
  if (!NAVIGATION_KEYS.has(key)) {
    return { _tag: 'none' }
  }

  const logicalKey =
    direction === 'rtl' && (key === 'ArrowLeft' || key === 'ArrowRight')
      ? key === 'ArrowLeft'
        ? 'ArrowRight'
        : 'ArrowLeft'
      : key

  switch (logicalKey) {
    case 'ArrowDown': {
      const target =
        enabledFrom(visible, currentIndex < 0 ? 0 : currentIndex + 1, 1) ??
        focused
      return target === undefined
        ? { _tag: 'none' }
        : { _tag: 'move', id: target }
    }
    case 'ArrowUp': {
      const target =
        enabledFrom(
          visible,
          currentIndex < 0 ? visible.length - 1 : currentIndex - 1,
          -1,
        ) ?? focused
      return target === undefined
        ? { _tag: 'none' }
        : { _tag: 'move', id: target }
    }
    case 'ArrowRight': {
      if (current === undefined) {
        return { _tag: 'none' }
      }
      if (current.hasChildren && !current.isExpanded) {
        return { _tag: 'toggle', id: current.id }
      }
      if (current.isExpanded) {
        const next = visible[currentIndex + 1]
        if (next !== undefined && next.parent === current.id) {
          return { _tag: 'move', id: next.id }
        }
      }
      // Leaf: swallow the key like astryx's preventDefault.
      return { _tag: 'move', id: current.id }
    }
    case 'ArrowLeft': {
      if (current === undefined) {
        return { _tag: 'none' }
      }
      if (current.isExpanded) {
        return { _tag: 'toggle', id: current.id }
      }
      return { _tag: 'move', id: current.parent ?? current.id }
    }
    case 'Home': {
      const target = enabledFrom(visible, 0, 1)
      return target === undefined
        ? { _tag: 'none' }
        : { _tag: 'move', id: target }
    }
    case 'End': {
      const target = enabledFrom(visible, visible.length - 1, -1)
      return target === undefined
        ? { _tag: 'none' }
        : { _tag: 'move', id: target }
    }
    case 'Enter':
    case ' ': {
      if (current === undefined || current.isDisabled) {
        // astryx does not preventDefault on a disabled row.
        return { _tag: 'none' }
      }
      if (current.hasInnerAction) {
        return { _tag: 'activate', id: current.id }
      }
      if (current.hasChildren) {
        return { _tag: 'toggle', id: current.id }
      }
      return { _tag: 'move', id: current.id }
    }
    default:
      return { _tag: 'none' }
  }
}

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------

export const FocusTreeListItem = Command.define('FocusTreeListItem', {
  args: { domId: S.String, focusIndex: S.optionalKey(S.Int) },
  messages: [Message.CompletedFocusTreeListItem],
  execute: ({ domId, focusIndex }) =>
    afterCommit.pipe(
      Effect.andThen(
        Effect.sync(() => {
          const item = document.getElementById(domId)
          const inner =
            item === null
              ? undefined
              : TreeReorder.focusableAt(item, focusIndex)
          const target = inner ?? item
          if (target instanceof HTMLElement) target.focus()
        }),
      ),
      Effect.as(Message.CompletedFocusTreeListItem()),
    ),
})

// ui-sdk's settleDraft gives the owner this commit turn to accept a
// controlled proposal, then reverts proposals the owner leaves unchanged.
export const WaitBeforeSettlingTreeReorder = Command.define(
  'WaitBeforeSettlingTreeReorder',
  {
    args: { version: S.Int },
    messages: [Message.CompletedTreeReorderSettle],
    execute: ({ version }) =>
      Effect.sleep('0 millis').pipe(
        Effect.as(Message.CompletedTreeReorderSettle({ version })),
      ),
  },
)

export const ClickTreeListItemAction = Command.define(
  'ClickTreeListItemAction',
  {
    args: { domId: S.String },
    messages: [Message.CompletedClickTreeListItemAction],
    execute: ({ domId }) =>
      Dom.clickElement(`#${CSS.escape(domId)}`).pipe(
        Effect.ignore,
        Effect.as(Message.CompletedClickTreeListItemAction()),
      ),
  },
)

// ---------------------------------------------------------------------------
// Update
// ---------------------------------------------------------------------------

export type UpdateReturn = Update.ReturnWithOutMessage<
  Model,
  Message,
  OutMessage
>

export const update = (model: Model, message: Message): UpdateReturn => {
  switch (message._tag) {
    case 'Ignored':
      return { model }
    case 'GotAnnouncementMessage': {
      const next = Announce.update(model.announcer, message.message)
      return {
        model: { ...model, announcer: next.model },
        commands: Command.mapMessages(next.commands ?? [], child =>
          Message.GotAnnouncementMessage({ message: child }),
        ),
      }
    }
    case 'GotTreeReorderMessage': {
      const result = TreeReorder.update(model.reorder, message.message, {
        value: message.rows,
        controlled: message.controlled,
        interaction: 'sibling',
        disabled: key => message.disabled.includes(key),
        isShown: key => message.shown.includes(key),
        label: key => message.labels[key],
      })
      let next: Model = { ...model, reorder: result.model }
      let outMessage: OutMessage | undefined
      let announcement: string | undefined
      let settleCommands: Array<
        ReturnType<typeof WaitBeforeSettlingTreeReorder>
      > = []
      for (const out of result.outMessages) {
        if (out._tag === 'Announced') {
          announcement = out.announcement
          outMessage = OutMessage.ReorderAnnouncement({
            type: out.type,
            announcement: out.announcement,
          })
        } else {
          announcement = out.announcement
          if (message.controlled) {
            const version = next.reorderVersion + 1
            next = { ...next, reorderVersion: version }
            settleCommands = [WaitBeforeSettlingTreeReorder({ version })]
          } else {
            next = { ...next, reorderedRows: out.rows }
          }
          if (Option.isSome(out.parent))
            next = {
              ...next,
              expandedOverrides: {
                ...next.expandedOverrides,
                [out.parent.value]: true,
              },
            }
          outMessage = OutMessage.TreeReordered({
            rows: out.rows,
            key: out.key,
            parent: out.parent,
            index: out.index,
            reason: out.reason,
            announcement: out.announcement,
          })
        }
      }
      const focusCommands = Option.match(result.maybeFocus, {
        onNone: (): Array<ReturnType<typeof FocusTreeListItem>> => [],
        onSome: target => [
          FocusTreeListItem({
            domId: itemDomId(model.id, target.key),
            ...(target.focusIndex === undefined
              ? {}
              : { focusIndex: target.focusIndex }),
          }),
        ],
      })
      // Restored focus may land on a descendant control, whose focus events
      // never reach the row's own OnFocus; the model must still track the row.
      const focusedNext = Option.match(result.maybeFocus, {
        onNone: () => next,
        onSome: target => ({ ...next, focusedId: Option.some(target.key) }),
      })
      if (announcement === undefined)
        return {
          model: focusedNext,
          commands: [...focusCommands, ...settleCommands],
          ...(outMessage === undefined ? {} : { outMessage }),
        }
      const announced = Announce.update(
        focusedNext.announcer,
        Announce.Message.RequestedAnnouncement({
          text: announcement,
          priority: 'assertive',
        }),
      )
      return {
        model: { ...focusedNext, announcer: announced.model },
        commands: [
          ...focusCommands,
          ...settleCommands,
          ...Command.mapMessages(announced.commands ?? [], child =>
            Message.GotAnnouncementMessage({ message: child }),
          ),
        ],
        ...(outMessage === undefined ? {} : { outMessage }),
      }
    }
    case 'CompletedTreeReorderSettle':
      return {
        model:
          message.version === model.reorderVersion
            ? { ...model, reorder: TreeReorder.settle(model.reorder) }
            : model,
      }
    case 'ToggledTreeListItem': {
      const next = { ...model.expandedOverrides }
      // `isExpanded` carries the resolved next value — the view computed it
      // against the item seed, so the model only records the override.
      next[message.id] = message.isExpanded
      return { model: { ...model, expandedOverrides: next } }
    }
    case 'FocusedTreeListItem':
      return {
        model: { ...model, focusedId: Option.some(message.id) },
      }
    case 'MovedTreeListFocus':
      return {
        model: { ...model, focusedId: Option.some(message.id) },
        commands: [
          FocusTreeListItem({ domId: itemDomId(model.id, message.id) }),
        ],
      }
    case 'PressedTreeListItemAction':
      return {
        model,
        outMessage: OutMessage.SelectedTreeListItem({ id: message.id }),
      }
    case 'RequestedTreeListItemActivation':
      // Forwards to the item's own inner action element — astryx's
      // `activateItem` clicks the row's `a[href]`/`button`; a selectable
      // row's inner button re-enters as PressedTreeListItemAction.
      return {
        model,
        commands: [
          ClickTreeListItemAction({
            domId: itemActionDomId(model.id, message.id),
          }),
        ],
      }
    case 'AppliedTreeListTypeahead': {
      const focusedId = Option.getOrUndefined(model.focusedId)
      const currentIndex = message.candidates.findIndex(
        item => item.id === focusedId,
      )
      if (message.key === ' ' && !Typeahead.isActive(model.typeahead)) {
        const current = message.candidates[currentIndex]
        if (current === undefined || current.isDisabled) return { model }
        if (current.hasInnerAction) {
          return update(
            model,
            Message.RequestedTreeListItemActivation({ id: current.id }),
          )
        }
        if (current.hasChildren) {
          return update(
            model,
            Message.ToggledTreeListItem({
              id: current.id,
              isExpanded: !(
                model.expandedOverrides[current.id] ?? current.isExpanded
              ),
            }),
          )
        }
        return update(model, Message.MovedTreeListFocus({ id: current.id }))
      }
      const next = Typeahead.search(model.typeahead, {
        key: message.key,
        labels: message.candidates.map(item => item.label),
        currentIndex,
        isDisabled: index => message.candidates[index]?.isDisabled === true,
      })
      const matchedId = Option.flatMap(next.maybeIndex, index =>
        Option.fromUndefinedOr(message.candidates[index]?.id),
      )
      return {
        model: {
          ...model,
          typeahead: next.model,
          focusedId: Option.match(matchedId, {
            onNone: () => model.focusedId,
            onSome: id => Option.some(id),
          }),
        },
        commands: [
          ...Command.mapMessages(next.commands, child =>
            Message.GotTypeaheadMessage({ message: child }),
          ),
          ...Option.match(matchedId, {
            onNone: (): Array<ReturnType<typeof FocusTreeListItem>> => [],
            onSome: id => [
              FocusTreeListItem({ domId: itemDomId(model.id, id) }),
            ],
          }),
        ],
      }
    }
    case 'GotTypeaheadMessage': {
      const next = Typeahead.update(model.typeahead, message.message)
      return {
        model: { ...model, typeahead: next.model },
        commands: Command.mapMessages(next.commands, child =>
          Message.GotTypeaheadMessage({ message: child }),
        ),
      }
    }
    case 'CompletedFocusTreeListItem':
    case 'CompletedClickTreeListItemAction':
      return { model }
  }
}
