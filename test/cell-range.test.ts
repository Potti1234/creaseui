import assert from 'node:assert/strict'
import { it } from 'node:test'
import { Option } from 'effect'

import * as Range from '../src/lib/behaviors/cell-range.ts'

const someBounds = (top: number, left: number, bottom: number, right: number) =>
  Option.some({ top, left, bottom, right })

it('retains the anchor and reports just the changed cells of an overlapping range', () => {
  const initial = Range.start({ row: 1, column: 1 })
  const earlier = Range.extend(initial, { row: 3, column: 3 })
  const previous = Range.bounds(earlier.anchor, earlier.end)
  const current = Range.bounds({ row: 2, column: 2 }, { row: 4, column: 4 })
  const { entered, left } = Range.byCellRange(previous, current)
  assert.deepEqual(entered, [
    { top: 4, bottom: 4, left: 2, right: 4 },
    { top: 2, bottom: 3, left: 4, right: 4 },
  ])
  assert.deepEqual(left, [
    { top: 1, bottom: 1, left: 1, right: 3 },
    { top: 2, bottom: 3, left: 1, right: 1 },
  ])
  assert.equal(
    Range.cellRangeMessage(Option.getOrThrow(current)),
    '3 rows by 3 columns selected',
  )
})

it('reports no changes for identical or absent ranges', () => {
  const cell = { row: 0, column: 0 }
  const range = Range.bounds(cell, cell)
  assert.deepEqual(Range.byCellRange(range, range), { entered: [], left: [] })
  assert.deepEqual(Range.byCellRange(Option.none(), range), {
    entered: [Option.getOrThrow(range)],
    left: [],
  })
  assert.equal(
    Option.isNone(Range.bounds(cell, { row: Infinity, column: 0 })),
    true,
  )
})

it('creates cell-range state with upstream keyboard and clipboard semantics', () => {
  const behavior = Range.createCellRange({ rows: () => 4, columns: () => 3 })
  const active = { row: 1, column: 1 }
  const key = (input: Partial<Range.KeyInput>) =>
    behavior.applyKey(model, {
      key: 'a',
      shift: false,
      ctrl: false,
      meta: false,
      active,
      ...input,
    })
  let model = Range.init()

  const all = key({ ctrl: true })
  assert.equal(Option.isSome(all), true)
  model = Option.getOrThrow(all).model
  assert.deepEqual(Option.getOrThrow(model.maybeRange), {
    anchor: { row: 0, column: 0 },
    end: { row: 3, column: 2 },
  })
  assert.equal(
    behavior.text(model, Option.none(), cell => `${cell.row}:${cell.column}`),
    Range.cellsToText([
      ['0:0', '0:1', '0:2'],
      ['1:0', '1:1', '1:2'],
      ['2:0', '2:1', '2:2'],
      ['3:0', '3:1', '3:2'],
    ]),
  )

  model = Range.init()
  const rows = key({ key: ' ', shift: true })
  assert.equal(Option.isSome(rows), true)
  model = Option.getOrThrow(rows).model
  assert.deepEqual(Option.getOrThrow(model.maybeRange), {
    anchor: { row: 1, column: 0 },
    end: { row: 1, column: 2 },
  })

  const columns = key({ key: ' ', ctrl: true })
  assert.equal(Option.isSome(columns), true)
  model = Option.getOrThrow(columns).model
  assert.deepEqual(Option.getOrThrow(model.maybeRange), {
    anchor: { row: 0, column: 0 },
    end: { row: 3, column: 2 },
  })

  const cleared = key({ key: 'Escape' })
  assert.equal(Option.isNone(Option.getOrThrow(cleared).model.maybeRange), true)
})

it('reports selected edges only for cells inside the explicit range', () => {
  assert.deepEqual(
    Range.rangeEdges(someBounds(1, 1, 3, 3), { row: 1, column: 3 }),
    ['top', 'right'],
  )
  assert.deepEqual(
    Range.rangeEdges(someBounds(1, 1, 3, 3), { row: 2, column: 2 }),
    [],
  )
  assert.deepEqual(
    Range.rangeEdges(someBounds(1, 1, 3, 3), { row: 4, column: 2 }),
    [],
  )
})
