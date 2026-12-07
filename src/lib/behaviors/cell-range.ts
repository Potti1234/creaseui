import { Option, Schema } from 'effect'

export const Cell = Schema.Struct({ row: Schema.Int, column: Schema.Int })
export type Cell = typeof Cell.Type

export const Range = Schema.Struct({ anchor: Cell, end: Cell })
export type Range = typeof Range.Type

export const Model = Schema.Struct({
  maybeRange: Schema.Option(Range),
})
export type Model = typeof Model.Type

export const init = (): Model => ({ maybeRange: Option.none() })

export const start = (cell: Cell): Range => ({ anchor: cell, end: cell })

export const extend = (range: Range, end: Cell): Range => ({
  anchor: range.anchor,
  end,
})

export type Bounds = Readonly<{
  top: number
  bottom: number
  left: number
  right: number
}>

export const bounds = (anchor: Cell, end: Cell): Option.Option<Bounds> => {
  if (
    [anchor.row, end.row, anchor.column, end.column].some(
      index => !Number.isSafeInteger(index) || index < 0,
    )
  )
    return Option.none()

  return Option.some({
    top: Math.min(anchor.row, end.row),
    bottom: Math.max(anchor.row, end.row),
    left: Math.min(anchor.column, end.column),
    right: Math.max(anchor.column, end.column),
  })
}

export const boundsOf = (range: Range): Option.Option<Bounds> =>
  bounds(range.anchor, range.end)

const activeBounds = (cell: Cell): Option.Option<Bounds> => bounds(cell, cell)

export const contains = (range: Option.Option<Bounds>, cell: Cell): boolean =>
  Option.exists(
    range,
    bounds =>
      cell.row >= bounds.top &&
      cell.row <= bounds.bottom &&
      cell.column >= bounds.left &&
      cell.column <= bounds.right,
  )

const difference = (
  range: Bounds | undefined,
  overlap: Bounds | undefined,
): ReadonlyArray<Bounds> => {
  if (!range) return []
  if (!overlap) return [range]
  return [
    { ...range, bottom: overlap.top - 1 },
    { ...range, top: overlap.bottom + 1 },
    { ...overlap, left: range.left, right: overlap.left - 1 },
    { ...overlap, left: overlap.right + 1, right: range.right },
  ].filter(part => part.top <= part.bottom && part.left <= part.right)
}

/** Return disjoint changed rectangles so a grid can skip its unchanged cells. */
export const byCellRange = (
  previous: Option.Option<Bounds>,
  current: Option.Option<Bounds>,
) => {
  const previousBounds = Option.getOrUndefined(previous)
  const currentBounds = Option.getOrUndefined(current)
  const top = Math.max(
    previousBounds?.top ?? Infinity,
    currentBounds?.top ?? Infinity,
  )
  const left = Math.max(
    previousBounds?.left ?? Infinity,
    currentBounds?.left ?? Infinity,
  )
  const bottom = Math.min(
    previousBounds?.bottom ?? -1,
    currentBounds?.bottom ?? -1,
  )
  const right = Math.min(
    previousBounds?.right ?? -1,
    currentBounds?.right ?? -1,
  )
  const overlap =
    top <= bottom && left <= right ? { top, left, bottom, right } : undefined
  return {
    entered: difference(currentBounds, overlap),
    left: difference(previousBounds, overlap),
  }
}

export const cellRangeMessage = ({
  top,
  left,
  bottom,
  right,
}: Bounds): string => {
  const rows = bottom - top + 1
  const columns = right - left + 1
  return rows * columns === 1
    ? '1 cell selected'
    : `${rows} ${rows === 1 ? 'row' : 'rows'} by ${columns} ${columns === 1 ? 'column' : 'columns'} selected`
}

export const isMultiCell = (range: Option.Option<Bounds>): boolean =>
  Option.exists(
    range,
    bounds => bounds.top !== bounds.bottom || bounds.left !== bounds.right,
  )

export type RangeEdge = 'top' | 'right' | 'bottom' | 'left'

/** The sides of the explicit range a cell sits on, in upstream edge order. */
export const rangeEdges = (
  range: Option.Option<Bounds>,
  cell: Cell,
): ReadonlyArray<RangeEdge> =>
  Option.match(range, {
    onNone: () => [],
    onSome: bounds =>
      contains(Option.some(bounds), cell)
        ? [
            ...(cell.row === bounds.top ? (['top'] as const) : []),
            ...(cell.column === bounds.right ? (['right'] as const) : []),
            ...(cell.row === bounds.bottom ? (['bottom'] as const) : []),
            ...(cell.column === bounds.left ? (['left'] as const) : []),
          ]
        : [],
  })

export const cellsToText = (
  rows: ReadonlyArray<ReadonlyArray<string>>,
): string =>
  rows
    .map(row =>
      row
        .map(value =>
          /[\t\r\n"]/.test(value)
            ? '"' + value.replaceAll('"', '""') + '"'
            : value,
        )
        .join('\t'),
    )
    .join('\n')

export const textToCells = (text: string): Array<Array<string>> => {
  let row: Array<string> = []
  const rows: Array<Array<string>> = [row]
  let value = ''
  let quoted = false

  for (let index = 0; index < text.length; index++) {
    const character = text.charAt(index)
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        value += '"'
        index++
      } else if (character === '"') quoted = false
      else value += character
    } else if (character === '"' && value === '') {
      quoted = true
    } else if (character === '\t') {
      row.push(value)
      value = ''
    } else if (character === '\r' || character === '\n') {
      row.push(value)
      row = []
      rows.push(row)
      value = ''
      if (character === '\r' && text[index + 1] === '\n') index++
    } else {
      value += character
    }
  }
  row.push(value)
  if (rows.length > 1 && row.length === 1 && row[0] === '') rows.pop()
  return rows
}

export type Options = Readonly<{
  rows: () => number
  columns: () => number
  message?: (bounds: Bounds) => string
}>

export type KeyInput = Readonly<{
  key: string
  shift: boolean
  ctrl: boolean
  meta: boolean
  alt?: boolean
  direction?: 'ltr' | 'rtl'
  active: Cell
}>

export type KeyResult = Readonly<{
  model: Model
  announcement: Option.Option<string>
}>

const sameCell = (left: Cell, right: Cell): boolean =>
  left.row === right.row && left.column === right.column

const sameRange = (left: Range, right: Range): boolean =>
  sameCell(left.anchor, right.anchor) && sameCell(left.end, right.end)

const sameMaybeRange = (
  left: Option.Option<Range>,
  right: Option.Option<Range>,
): boolean =>
  (Option.isNone(left) && Option.isNone(right)) ||
  (Option.isSome(left) &&
    Option.isSome(right) &&
    sameRange(left.value, right.value))

/** Pure, Foldkit-owned port of ui-sdk's `createCellRange` state and range
 * policy. Pointer hit detection, scrolling and DOM focus stay in the
 * composing component or its Mount. */
export const createCellRange = (options: Options) => {
  const rows = () => Math.max(0, Math.floor(options.rows()))
  const columns = () => Math.max(0, Math.floor(options.columns()))
  const message = options.message ?? cellRangeMessage

  const clamp = (cell: Cell): Cell => ({
    row: Math.max(0, Math.min(rows() - 1, cell.row)),
    column: Math.max(0, Math.min(columns() - 1, cell.column)),
  })

  const normalize = (range: Option.Option<Range>): Option.Option<Range> =>
    rows() === 0 || columns() === 0
      ? Option.none()
      : Option.map(range, range => ({
          anchor: clamp(range.anchor),
          end: clamp(range.end),
        }))

  const select = (model: Model, range: Option.Option<Range>): Model => {
    const maybeRange = normalize(range)
    return sameMaybeRange(model.maybeRange, maybeRange) ? model : { maybeRange }
  }

  const clear = (model: Model): Model => select(model, Option.none())

  const selectAll = (model: Model): Model =>
    select(
      model,
      Option.some({
        anchor: { row: 0, column: 0 },
        end: { row: rows() - 1, column: columns() - 1 },
      }),
    )

  const selectRows = (model: Model, from: number, to = from): Model =>
    select(
      model,
      Option.some({
        anchor: { row: from, column: 0 },
        end: { row: to, column: columns() - 1 },
      }),
    )

  const selectColumns = (model: Model, from: number, to = from): Model =>
    select(
      model,
      Option.some({
        anchor: { row: 0, column: from },
        end: { row: rows() - 1, column: to },
      }),
    )

  const extendFrom = (model: Model, active: Cell, end: Cell): Model => {
    const anchor = Option.match(model.maybeRange, {
      onNone: () => active,
      onSome: range => range.anchor,
    })
    return select(
      model,
      sameCell(anchor, end) ? Option.none() : Option.some({ anchor, end }),
    )
  }

  const press = (
    model: Model,
    active: Option.Option<Cell>,
    cell: Cell,
    shift: boolean,
  ): Model =>
    shift && Option.isSome(active)
      ? extendFrom(model, active.value, cell)
      : clear(model)

  const drag = (model: Model, startCell: Cell, end: Cell): Model =>
    select(
      model,
      sameCell(startCell, end)
        ? Option.none()
        : Option.some({ anchor: startCell, end }),
    )

  const boundsFor = (
    model: Model,
    active: Option.Option<Cell>,
  ): Option.Option<Bounds> =>
    Option.match(normalize(model.maybeRange), {
      onNone: () => Option.flatMap(active, activeBounds),
      onSome: boundsOf,
    })

  const text = (
    model: Model,
    active: Option.Option<Cell>,
    read: (cell: Cell) => string,
  ): string =>
    Option.match(boundsFor(model, active), {
      onNone: () => '',
      onSome: bounds => {
        const values: Array<Array<string>> = []
        for (let row = bounds.top; row <= bounds.bottom; row++) {
          const line: Array<string> = []
          for (let column = bounds.left; column <= bounds.right; column++)
            line.push(read({ row, column }))
          values.push(line)
        }
        return cellsToText(values)
      },
    })

  const applyKey = (
    model: Model,
    input: KeyInput,
  ): Option.Option<KeyResult> => {
    if (input.alt === true || rows() === 0 || columns() === 0)
      return Option.none()
    const active = clamp(input.active)
    const mod = input.ctrl || input.meta
    const finish = (range: Option.Option<Range>): Option.Option<KeyResult> => {
      const next = select(model, range)
      return Option.some({
        model: next,
        announcement: Option.map(boundsFor(next, Option.some(active)), message),
      })
    }
    if (mod && !input.shift && input.key.toLowerCase() === 'a')
      return finish(
        Option.some({
          anchor: { row: 0, column: 0 },
          end: { row: rows() - 1, column: columns() - 1 },
        }),
      )

    const currentBounds = boundsFor(model, Option.some(active))
    if (input.key === ' ' && input.shift && !mod) {
      return Option.match(currentBounds, {
        onNone: () => Option.none(),
        onSome: current =>
          finish(
            Option.some({
              anchor: { row: current.top, column: 0 },
              end: { row: current.bottom, column: columns() - 1 },
            }),
          ),
      })
    }
    if (input.key === ' ' && mod && !input.shift) {
      return Option.match(currentBounds, {
        onNone: () => Option.none(),
        onSome: current =>
          finish(
            Option.some({
              anchor: { row: 0, column: current.left },
              end: { row: rows() - 1, column: current.right },
            }),
          ),
      })
    }
    if (input.key === 'Escape' && Option.isSome(model.maybeRange))
      return finish(Option.none())

    if (!input.shift) return Option.none()
    const end = Option.match(model.maybeRange, {
      onNone: () => active,
      onSome: range => range.end,
    })
    const last = { row: rows() - 1, column: columns() - 1 }
    const far = (to: number, edge: number) => (mod ? edge : to)
    const rtl = input.direction === 'rtl'
    let to: Cell | undefined
    switch (input.key) {
      case 'ArrowUp':
        to = { row: far(end.row - 1, 0), column: end.column }
        break
      case 'ArrowDown':
        to = { row: far(end.row + 1, last.row), column: end.column }
        break
      case 'ArrowLeft':
        to = {
          row: end.row,
          column: far(end.column + (rtl ? 1 : -1), rtl ? last.column : 0),
        }
        break
      case 'ArrowRight':
        to = {
          row: end.row,
          column: far(end.column + (rtl ? -1 : 1), rtl ? 0 : last.column),
        }
        break
      case 'Home':
        to = mod ? { row: 0, column: 0 } : { row: end.row, column: 0 }
        break
      case 'End':
        to = mod ? last : { row: end.row, column: last.column }
        break
    }
    if (to === undefined) return Option.none()
    const endCell = clamp(to)
    const anchor = Option.match(model.maybeRange, {
      onNone: () => active,
      onSome: range => range.anchor,
    })
    return finish(
      sameCell(anchor, endCell)
        ? Option.none()
        : Option.some({ anchor, end: endCell }),
    )
  }

  return {
    select,
    selectAll,
    selectRows,
    selectColumns,
    clear,
    extend: extendFrom,
    press,
    drag,
    bounds: boundsFor,
    contains: (model: Model, active: Option.Option<Cell>, cell: Cell) =>
      contains(boundsFor(model, active), cell),
    text,
    applyKey,
  }
}

export const selectedBounds = (
  model: Model,
  active: Option.Option<Cell>,
): Option.Option<Bounds> =>
  Option.match(model.maybeRange, {
    onNone: () => Option.flatMap(active, activeBounds),
    onSome: boundsOf,
  })
