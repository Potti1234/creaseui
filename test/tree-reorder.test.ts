import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Option } from 'effect'

import * as Reorder from '@/lib/behaviors/tree-reorder'
import * as Tree from '@/lib/tree-list'

const rows: ReadonlyArray<Reorder.Row> = [
  { key: 'src', depth: 0 },
  { key: 'components', depth: 1 },
  { key: 'button', depth: 2 },
  { key: 'card', depth: 2 },
  { key: 'app', depth: 1 },
  { key: 'public', depth: 0 },
]

const options = (
  value: ReadonlyArray<Reorder.Row> = rows,
  overrides: Partial<Reorder.Options> = {},
): Reorder.Options => ({
  value,
  label: key => key.toUpperCase(),
  ...overrides,
})

const keys = (value: ReadonlyArray<Reorder.Row>) =>
  value.map(row => `${row.key}:${String(row.depth)}`)

test('flat row helpers find subtree ends, places, depth ranges and moved rows', () => {
  assert.equal(Reorder.subtreeEnd(rows, 1), 4)
  assert.deepEqual(Reorder.placeOf(rows, 4), { parent: 0, position: 1 })
  assert.deepEqual(Reorder.depthRange(rows[0], rows[5], 2), {
    min: 0,
    max: 1,
  })
  assert.deepEqual(
    keys(Reorder.movedRows(rows, 'components', Option.none(), 0)),
    ['src:0', 'app:1', 'public:0', 'components:0', 'button:1', 'card:1'],
  )
})

test('keyboard draft moves a whole subtree, announces labels and commits parent details', () => {
  const grabbed = Reorder.grab(Reorder.init(), 'components', options())
  assert.equal(
    grabbed.outMessages[0]?._tag === 'Announced'
      ? grabbed.outMessages[0].announcement
      : '',
    'Picked up COMPONENTS, level 2 in SRC, position 1 of 2.',
  )
  const moved = Reorder.place(grabbed.model, 0, 1, options())
  assert.deepEqual(keys(Reorder.rows(moved.model, rows)), [
    'components:0',
    'button:1',
    'card:1',
    'src:0',
    'app:1',
    'public:0',
  ])
  const dropped = Reorder.drop(moved.model, options())
  const committed = dropped.outMessages[0]
  assert.equal(committed?._tag, 'CommittedRows')
  if (committed?._tag !== 'CommittedRows') return
  assert.deepEqual(committed.parent, Option.none())
  assert.equal(committed.index, 0)
  assert.equal(committed.reason, 'move-key')
  assert.equal(
    committed.announcement,
    'Dropped COMPONENTS at level 1, position 1 of 3.',
  )
  assert.deepEqual(dropped.maybeFocus, Option.some({ key: 'components' }))
})

test('undoing keyboard movement does not emit a reorder commit', () => {
  const grabbed = Reorder.grab(Reorder.init(), 'components', options())
  const moved = Reorder.place(grabbed.model, 0, 0, options())
  const undone = Reorder.place(moved.model, 1, 1, options())
  assert.deepEqual(Reorder.rows(undone.model, rows), rows)
  const dropped = Reorder.drop(undone.model, options())
  assert.equal(dropped.outMessages[0]?._tag, 'Announced')
})

test('focus restoration carries a captured descendant focusable index', () => {
  const grabbed = Reorder.grab(Reorder.init(), 'components', options(), 1)
  const moved = Reorder.place(grabbed.model, 0, 0, options())
  const dropped = Reorder.drop(moved.model, options())
  assert.deepEqual(
    dropped.maybeFocus,
    Option.some({ key: 'components', focusIndex: 1 }),
  )
})

test('move-time focus sampling replaces the stale press-time sample', () => {
  const pressed = Reorder.update(
    Reorder.init(),
    Reorder.Message.PressedItem({
      key: 'app',
      pointerId: 1,
      at: { x: 0, y: 0 },
      offset: { x: 0, y: 0 },
      size: { width: 20, height: 20 },
      depth: 1,
      direction: 'ltr',
    }),
    options(),
  ).model
  const moved = Reorder.update(
    pressed,
    Reorder.Message.MovedPointer({
      pointerId: 1,
      at: { x: 0, y: 12 },
      maybeSlot: Option.some(0),
      focusIndex: 2,
    }),
    options(),
  ).model
  const dropped = Reorder.drop(moved, options())
  assert.deepEqual(
    dropped.maybeFocus,
    Option.some({ key: 'app', focusIndex: 2 }),
  )
  const clearedFocus = Reorder.update(
    Reorder.update(
      Reorder.init(),
      Reorder.Message.PressedItem({
        key: 'app',
        pointerId: 1,
        at: { x: 0, y: 0 },
        offset: { x: 0, y: 0 },
        size: { width: 20, height: 20 },
        depth: 1,
        direction: 'ltr',
        focusIndex: 1,
      }),
      options(),
    ).model,
    Reorder.Message.MovedPointer({
      pointerId: 1,
      at: { x: 0, y: 12 },
      maybeSlot: Option.some(0),
      focusIndex: null,
    }),
    options(),
  ).model
  assert.deepEqual(
    Reorder.drop(clearedFocus, options()).maybeFocus,
    Option.some({ key: 'app' }),
  )
})

test('tree list tracks the row whose focus a reorder restores', () => {
  const send = (model: Tree.Model, message: Reorder.Message) =>
    Tree.update(
      model,
      Tree.wrapTreeReorderMessage(items, model, false, message),
    )
  const initial = Tree.init({ id: 'tree' })
  assert.deepEqual(initial.focusedId, Option.none())
  const pressed = send(
    initial,
    Reorder.Message.PressedItem({
      key: 'app',
      pointerId: 1,
      at: { x: 0, y: 0 },
      offset: { x: 0, y: 0 },
      size: { width: 20, height: 20 },
      depth: 1,
      direction: 'ltr',
    }),
  ).model
  const moved = send(
    pressed,
    Reorder.Message.MovedPointer({
      pointerId: 1,
      at: { x: 0, y: 12 },
      maybeSlot: Option.some(1),
      dropAim: { key: 'components', nest: true, after: true },
    }),
  ).model
  const released = send(
    moved,
    Reorder.Message.ReleasedPointer({
      pointerId: 1,
      dropAim: { key: 'components', nest: true, after: true },
    }),
  )
  assert.deepEqual(released.model.focusedId, Option.some('app'))
})

test('pointer release uses the final drop target rather than a stale move target', () => {
  const sibling = options(rows, { interaction: 'sibling' })
  const pressed = Reorder.update(
    Reorder.init(),
    Reorder.Message.PressedItem({
      key: 'app',
      pointerId: 1,
      at: { x: 0, y: 0 },
      offset: { x: 0, y: 0 },
      size: { width: 20, height: 20 },
      depth: 1,
      direction: 'ltr',
    }),
    sibling,
  ).model
  const moved = Reorder.update(
    pressed,
    Reorder.Message.MovedPointer({
      pointerId: 1,
      at: { x: 8, y: 8 },
      maybeSlot: Option.some(1),
      dropAim: { key: 'components', nest: true, after: true },
    }),
    sibling,
  ).model
  const released = Reorder.update(
    moved,
    Reorder.Message.ReleasedPointer({
      pointerId: 1,
      dropAim: { key: 'public', nest: false, after: false },
    }),
    sibling,
  )
  const committed = released.outMessages.find(
    message => message._tag === 'CommittedRows',
  )
  assert.equal(committed?._tag, 'CommittedRows')
  if (committed?._tag !== 'CommittedRows') return
  assert.deepEqual(keys(committed.rows).slice(-2), ['app:0', 'public:0'])
})

test('depth limits include the moving subtree and imperative moves commit at once', () => {
  const limited = options(rows, { maxDepth: 1 })
  const moved = Reorder.move(
    Reorder.init(),
    'components',
    Option.none(),
    3,
    limited,
  )
  const committed = moved.outMessages[0]
  assert.equal(committed?._tag, 'CommittedRows')
  if (committed?._tag !== 'CommittedRows') return
  assert.deepEqual(keys(committed.rows), [
    'src:0',
    'app:1',
    'public:0',
    'components:0',
    'button:1',
    'card:1',
  ])
})

test('cancel restores the owner rows and controlled commits wait in pendingRows', () => {
  const grabbed = Reorder.grab(Reorder.init(), 'components', options())
  const moved = Reorder.place(grabbed.model, 0, 0, options())
  const cancelled = Reorder.cancel(moved.model, options())
  assert.deepEqual(Reorder.rows(cancelled.model, rows), rows)
  assert.equal(cancelled.outMessages[0]?._tag, 'Announced')

  const controlled = options(rows, { controlled: true })
  const proposed = Reorder.drop(
    Reorder.place(grabbed.model, 0, 0, controlled).model,
    controlled,
  )
  assert.notEqual(proposed.model.pendingRows, undefined)
  assert.deepEqual(
    Reorder.rows(proposed.model, rows),
    proposed.model.pendingRows,
  )
  assert.deepEqual(Reorder.rows(Reorder.settle(proposed.model), rows), rows)
})

test('setRows rebases an active draft and drops it when its root disappears', () => {
  const grabbed = Reorder.grab(Reorder.init(), 'components', options())
  const moved = Reorder.place(grabbed.model, 0, 0, options())
  const inserted: ReadonlyArray<Reorder.Row> = [
    { key: 'new-root', depth: 0 },
    ...rows,
  ]
  const rebased = Reorder.setRows(moved.model, inserted, {})
  assert.equal(Option.isSome(rebased.draft), true)
  assert.equal(rebased.draft.value.rows[0]?.key, 'new-root')
  const missing = Reorder.setRows(
    moved.model,
    rows.filter(
      row =>
        row.key !== 'components' && row.key !== 'button' && row.key !== 'card',
    ),
    {},
  )
  assert.equal(Option.isNone(missing.draft), true)
})

const items: ReadonlyArray<Tree.TreeListItemData> = [
  {
    id: 'src',
    label: 'src',
    isExpanded: true,
    children: [
      {
        id: 'components',
        label: 'components',
        isExpanded: true,
        children: [
          { id: 'button', label: 'Button.ts' },
          { id: 'card', label: 'Card.ts' },
        ],
      },
      { id: 'app', label: 'App.ts' },
    ],
  },
  { id: 'public', label: 'public' },
]

const modifiers = {
  shiftKey: false,
  ctrlKey: false,
  metaKey: false,
  altKey: false,
}

const press = (
  model: Tree.Model,
  key: string,
  shiftKey = false,
  controlled = false,
) => {
  const message = Option.getOrThrow(
    Tree.reorderKey(
      items,
      model,
      key,
      { ...modifiers, shiftKey },
      'ltr',
      controlled,
    ),
  )
  return Tree.update(model, message)
}

test('tree list converts nested data to flat rows and back without losing payloads', () => {
  assert.deepEqual(Tree.rowsFromItems(items), [
    { key: 'src', depth: 0 },
    { key: 'components', depth: 1 },
    { key: 'button', depth: 2 },
    { key: 'card', depth: 2 },
    { key: 'app', depth: 1 },
    { key: 'public', depth: 0 },
  ])
  const roundTripped = Tree.itemsFromRows(Tree.rowsFromItems(items), items)
  assert.deepEqual(
    roundTripped.map(item => item.id),
    items.map(item => item.id),
  )
  assert.deepEqual(
    roundTripped[0]?.children?.[0]?.children?.[0],
    items[0]?.children?.[0]?.children?.[0],
  )
})

test('tree list keeps or discards a keyboard reorder draft', () => {
  const initial = Tree.update(
    Tree.init({ id: 'tree' }),
    Tree.Message.FocusedTreeListItem({ id: 'app' }),
  ).model
  const grabbed = press(initial, ' ', true).model
  assert.equal(Tree.isReorderActive(grabbed), true)
  const moved = press(grabbed, 'ArrowRight').model
  assert.deepEqual(
    Tree.reorderedItems(items, moved)[0]?.children?.[0]?.children?.map(
      item => item.id,
    ),
    ['button', 'card', 'app'],
  )
  const cancelled = press(moved, 'Escape').model
  assert.deepEqual(
    Tree.reorderedItems(items, cancelled)[0]?.children?.[0]?.children?.map(
      item => item.id,
    ),
    ['button', 'card'],
  )
  const committed = press(moved, 'Enter')
  assert.equal(committed.outMessage?._tag, 'TreeReordered')
  assert.deepEqual(
    Tree.reorderedItems(
      items,
      committed.model,
    )[0]?.children?.[0]?.children?.map(item => item.id),
    ['button', 'card', 'app'],
  )
})

test('tree list settles a rejected controlled proposal after its commit turn', () => {
  const initial = Tree.update(
    Tree.init({ id: 'tree' }),
    Tree.Message.FocusedTreeListItem({ id: 'app' }),
  ).model
  const grabbed = press(initial, ' ', true, true).model
  const moved = press(grabbed, 'ArrowRight', false, true).model
  const committed = press(moved, 'Enter', false, true)
  assert.equal(committed.outMessage?._tag, 'TreeReordered')
  assert.equal(committed.model.reorderVersion, 1)
  assert.notEqual(committed.model.reorder.pendingRows, undefined)
  assert.deepEqual(
    Tree.reorderedItems(
      items,
      committed.model,
    )[0]?.children?.[0]?.children?.map(item => item.id),
    ['button', 'card', 'app'],
  )
  const settled = Tree.update(
    committed.model,
    Tree.Message.CompletedTreeReorderSettle({
      version: committed.model.reorderVersion,
    }),
  ).model
  assert.equal(settled.reorder.pendingRows, undefined)
  assert.deepEqual(
    Tree.reorderedItems(items, settled)[0]?.children?.[0]?.children?.map(
      item => item.id,
    ),
    ['button', 'card'],
  )
})

test('tree list routes reorder announcements into its live-region model', () => {
  const initial = Tree.update(
    Tree.init({ id: 'tree' }),
    Tree.Message.FocusedTreeListItem({ id: 'app' }),
  ).model
  const grabbed = press(initial, ' ', true)
  assert.equal(grabbed.outMessage?._tag, 'ReorderAnnouncement')
  assert.equal(
    grabbed.model.announcer.pendingText,
    'Picked up App.ts, level 2 in src, position 2 of 2.',
  )
})

const legacyItems: ReadonlyArray<Tree.TreeListItemData> = [
  { id: 'folder', label: 'Folder' },
  {
    id: 'moving',
    label: 'Moving',
    children: [{ id: 'child', label: 'Child' }],
  },
  { id: 'last', label: 'Last' },
]

test('reparenting compatibility helper moves a subtree and refuses cycles', () => {
  const placement = Reorder.placementFor(legacyItems, 'moving', 'indent')!
  const nested = Reorder.place(legacyItems, placement)
  assert.deepEqual(
    nested.map(item => item.id),
    ['folder', 'last'],
  )
  assert.equal(nested[0]?.children?.[0]?.children?.[0]?.id, 'child')
  assert.equal(
    Reorder.place(nested, { id: 'folder', parent: 'child', before: null }),
    nested,
  )
  const restored = Reorder.place(
    nested,
    Reorder.placementFor(nested, 'moving', 'outdent')!,
  )
  assert.deepEqual(
    restored.map(item => item.id),
    legacyItems.map(item => item.id),
  )
  assert.equal(restored[0]?.children?.length, 0)
  assert.equal(restored[1], legacyItems[1])
})

test('tree list keeps sibling-local keyboard draft compatibility', () => {
  const initial = Tree.update(
    Tree.init({ id: 'tree' }),
    Tree.Message.FocusedTreeListItem({ id: 'moving' }),
  ).model
  const key = (model: Tree.Model, key: string, shiftKey = false) =>
    Tree.update(
      model,
      Option.getOrThrow(
        Tree.reorderKey(
          Tree.reorderedItems(legacyItems, model),
          model,
          key,
          {
            shiftKey,
            ctrlKey: false,
            metaKey: false,
            altKey: false,
          },
          'ltr',
        ),
      ),
    ).model
  const moving = key(key(initial, ' ', true), 'ArrowUp')
  assert.equal(Tree.reorderedItems(legacyItems, moving)[0]?.id, 'moving')
  assert.equal(
    Tree.reorderedItems(legacyItems, key(moving, 'Escape'))[0]?.id,
    'folder',
  )
  assert.equal(
    Tree.reorderedItems(legacyItems, key(moving, 'Enter'))[0]?.id,
    'moving',
  )
})
