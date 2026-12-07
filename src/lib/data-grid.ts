import * as CalendarPrimitive from '@/lib/behaviors/calendar'
/* Skin-neutral model for the data-grid component (mirrors tablecn's
   use-data-grid state: focused/editing cell, selected ranges, sorting,
   filtering, hidden columns, row height, search overlay, undo/redo).
   Row access is injected via DataGridConfig so the model stays serializable
   and renderer-agnostic. */

import { Effect, Option, Queue, Schema as S, Stream } from 'effect'
import * as Calendar from 'foldkit/calendar'
import type { HtmlBuilder } from 'foldkit/html'
import { defineMessageUnion } from 'foldkit/message'
import * as Mount from 'foldkit/mount'

import * as InlineEdit from '@/lib/behaviors/inline-edit'
import { dateFromISO, dateToISO } from '@/lib/date-parse'
import * as CellSelection from './behaviors/cell-range'
import { liveRegionAttributes } from './behaviors/announce'
import * as GridFocus from '@/lib/behaviors/grid-focus'
import * as UndoStack from '@/lib/behaviors/undo-stack'

export type CellVariant =
  | 'text'
  | 'number'
  | 'long-text'
  | 'select'
  | 'multi-select'
  | 'date'
  | 'file'
  | 'checkbox'
  | 'url'

export type FileCellData = Readonly<{
  id: string
  name: string
  size: number
  type: string
  url: string
}>

/* One column of the grid: presentation fields (header/iconName/width),
   the cell variant that picks the editor, variant options, and the row
   accessors the model needs. `get` is the cell's display/filter/sort text;
   `set` commits a text-style value ('' clears); boolean and file cells use
   getBoolean/getFiles + setFiles; multi-select reads getOptions and commits
   a ', '-joined set. */
export type DataGridColumn<Row> = Readonly<{
  id: string
  header: string
  iconName: string
  width: number
  variant: CellVariant
  options?: ReadonlyArray<string>
  numberMin?: number
  numberMax?: number
  numberStep?: number
  maxFiles?: number
  maxFileSize?: number
  get: (row: Row) => string
  set?: (row: Row, value: string) => Row
  getBoolean?: (row: Row) => boolean
  getOptions?: (row: Row) => ReadonlyArray<string>
  getFiles?: (row: Row) => ReadonlyArray<FileCellData>
  setFiles?: (row: Row, files: ReadonlyArray<FileCellData>) => Row
}>

export type DataGridConfig<Row> = Readonly<{
  history?: UndoStack.Options
  columns: ReadonlyArray<DataGridColumn<Row>>
  rowKey: (row: Row) => string
  createRow: (key: string) => Row
}>

const columnById = <Row>(
  config: DataGridConfig<Row>,
  id: string,
): DataGridColumn<Row> | undefined => config.columns.find(c => c.id === id)

export const ROW_HEIGHTS = [
  { id: 'short', label: 'Short', height: 36 },
  { id: 'medium', label: 'Medium', height: 48 },
  { id: 'tall', label: 'Tall', height: 64 },
  { id: 'extra-tall', label: 'Extra tall', height: 80 },
] as const
export type RowHeightId = (typeof ROW_HEIGHTS)[number]['id']

export const CellAddress = S.Struct({ row: S.Number, column: S.String })
export type CellAddress = typeof CellAddress.Type

export const CellRange = S.Struct({
  start: CellAddress,
  end: CellAddress,
})
export type CellRange = typeof CellRange.Type

export const Model = S.Struct({
  viewportHeight: S.Number,
  rows: S.Array(S.Any),
  columnOrder: S.Array(S.String),
  hiddenColumnIds: S.Array(S.String),
  sorting: S.Array(S.Struct({ id: S.String, desc: S.Boolean })),
  filters: S.Array(S.Struct({ column: S.String, value: S.String })),
  rowHeight: S.String,
  focusedCell: S.Struct({ row: S.Number, column: S.String }),
  inlineEdit: InlineEdit.Model,
  cellRange: CellSelection.Model,
  selectedRanges: S.Array(CellRange),
  selectedRowIndexes: S.Array(S.Number),
  lastSelectedRowIndex: S.Number,
  openPanel: S.String,
  contextMenu: S.Struct({
    open: S.Boolean,
    x: S.Number,
    y: S.Number,
    row: S.Number,
    column: S.String,
  }),
  searchOpen: S.Boolean,
  searchQuery: S.String,
  matchIndex: S.Number,
  history: UndoStack.Model(S.Array(S.Any)),
  direction: S.Literals(['ltr', 'rtl']),
  scrollTop: S.Number,
  cellCalendar: CalendarPrimitive.Model,
})
export type Model = typeof Model.Type

const gridCell = (
  position: Readonly<{ row: number; column: string }>,
  columns: ReadonlyArray<string>,
): Option.Option<CellSelection.Cell> => {
  const column = columns.indexOf(position.column)
  return position.row >= 0 && column >= 0
    ? Option.some({ row: position.row, column })
    : Option.none()
}

const rangeBehavior = <Row>(model: Model, config: DataGridConfig<Row>) =>
  CellSelection.createCellRange({
    rows: () => displayedRows(model, config).length,
    columns: () => visibleColumns(model).length,
  })

const updateRangeWithKey = <Row>(
  model: Model,
  key: string,
  ctrl: boolean,
  shift: boolean,
  config: DataGridConfig<Row>,
): Model => {
  const columns = visibleColumns(model)
  const active = gridCell(model.focusedCell, columns)
  if (Option.isNone(active)) return model
  const result = rangeBehavior(model, config).applyKey(model.cellRange, {
    key,
    ctrl,
    meta: false,
    shift,
    direction: model.direction,
    active: active.value,
  })
  return Option.match(result, {
    onNone: () => model,
    onSome: next => ({ ...model, cellRange: next.model }),
  })
}

export const selection = (model: Model, columns: ReadonlyArray<string>) => {
  const active = gridCell(model.focusedCell, columns)
  const range = CellSelection.selectedBounds(model.cellRange, active)
  const explicit = Option.flatMap(
    model.cellRange.maybeRange,
    CellSelection.boundsOf,
  )
  const cell = (row: number, columnId: string) =>
    gridCell({ row, column: columnId }, columns)
  return {
    contains: (row: number, column: string): boolean =>
      Option.exists(cell(row, column), address =>
        CellSelection.contains(range, address),
      ),
    explicitContains: (row: number, column: string): boolean =>
      Option.exists(cell(row, column), address =>
        CellSelection.contains(explicit, address),
      ),
    edges: (
      row: number,
      column: string,
    ): ReadonlyArray<CellSelection.RangeEdge> =>
      Option.match(cell(row, column), {
        onNone: () => [],
        onSome: address => CellSelection.rangeEdges(explicit, address),
      }),
    text: Option.match(range, {
      onNone: () => '',
      onSome: bounds =>
        CellSelection.isMultiCell(range)
          ? CellSelection.cellRangeMessage(bounds)
          : '',
    }),
  }
}

export const cellSelection = (model: Model, columns: ReadonlyArray<string>) =>
  selection(model, columns).contains

export const selectionAnnouncement = <Msg>(text: string, h: HtmlBuilder<Msg>) =>
  h.div(liveRegionAttributes('polite', h), [text])

export const Message = defineMessageUnion({
  FocusedCell: { row: S.Number, column: S.String },
  StartedEditing: { row: S.Number, column: S.String, seed: S.String },
  ChangedDraft: { value: S.String },
  CommittedDraft: { move: S.String },
  CanceledEdit: {},
  CompletedEditorFocus: {},
  SetCellValue: { row: S.Number, column: S.String, value: S.String },
  ToggledCellBoolean: { row: S.Number, column: S.String },
  AppliedCellOption: { row: S.Number, column: S.String, value: S.String },
  ToggledCellOption: { row: S.Number, column: S.String, option: S.String },
  ClearedCellOptions: { row: S.Number, column: S.String },
  GotCellCalendarMessage: { message: CalendarPrimitive.Message },
  PickedCellFiles: {
    files: S.Array(
      S.Struct({
        name: S.String,
        size: S.Number,
        type: S.String,
        url: S.String,
      }),
    ),
  },
  RemovedCellFile: { row: S.Number, column: S.String, fileId: S.String },
  ClearedSelection: {},
  SelectedCell: { row: S.Number, column: S.String, additive: S.Boolean },
  SelectedRange: { row: S.Number, column: S.String, extend: S.Boolean },
  SelectedRowIndex: {
    index: S.Number,
    shiftKey: S.Boolean,
    additive: S.Boolean,
  },
  ToggledAllRows: { checked: S.Boolean },
  SetSorting: { column: S.String, desc: S.Boolean },
  RemovedSort: { column: S.String },
  HidColumn: { column: S.String },
  ToggledSort: { column: S.String },
  AddedFilter: { column: S.String, value: S.String },
  RemovedFilter: { column: S.String },
  ToggledColumnHidden: { column: S.String },
  SetRowHeight: { height: S.String },
  SetPanel: { panel: S.String },
  OpenedContextMenu: {
    x: S.Number,
    y: S.Number,
    row: S.Number,
    column: S.String,
  },
  ClosedContextMenu: {},
  AppliedContextAction: { action: S.String },
  PastedCells: { text: S.String },
  AddedRow: {},
  AddedRowAt: { index: S.Number },
  DeletedRows: { indexes: S.Array(S.Number) },
  ToggledSearch: {},
  ChangedSearchQuery: { value: S.String },
  SetMatchIndex: { index: S.Number },
  NavigatedMatch: { direction: S.String },
  Undo: {},
  Redo: {},
  SetDirection: { direction: S.Literals(['ltr', 'rtl']) },
  SetViewportHeight: { height: S.Number },
  GridKey: {
    key: S.String,
    ctrl: S.Boolean,
    shift: S.Boolean,
    meta: S.Boolean,
  },
  Scrolled: { scrollTop: S.Number },
})
export type Message = typeof Message.Type

const today = (): Calendar.CalendarDate =>
  Calendar.fromDateInZone(new Date(), 'UTC')

export const init = <Row>(
  config: DataGridConfig<Row>,
  rows: ReadonlyArray<Row>,
): Model => ({
  rows,
  cellCalendar: CalendarPrimitive.init({
    id: 'data-grid-cell-calendar',
    today: today(),
  }),
  columnOrder: config.columns.map(column => column.id),
  hiddenColumnIds: [],
  sorting: [],
  filters: [],
  rowHeight: 'short',
  focusedCell: { row: -1, column: '' },
  inlineEdit: InlineEdit.init(),
  cellRange: CellSelection.init(),
  selectedRanges: [],
  selectedRowIndexes: [],
  lastSelectedRowIndex: -1,
  openPanel: '',
  contextMenu: { open: false, x: 0, y: 0, row: -1, column: '' },
  searchOpen: false,
  searchQuery: '',
  matchIndex: 0,
  history: UndoStack.init(),
  direction: 'ltr',
  scrollTop: 0,
  viewportHeight: 400,
})

export const rowHeightPx = (id: string): number =>
  ROW_HEIGHTS.find(entry => entry.id === id)?.height ?? 36

export const viewportHeightPx = (model: Model): number =>
  Math.max(400, model.viewportHeight - 150)

export const headerHeightPx = 33

export const pageSize = (model: Model): number =>
  Math.max(
    1,
    Math.floor(
      (viewportHeightPx(model) - headerHeightPx) / rowHeightPx(model.rowHeight),
    ),
  )

const rowsArray = <Row>(model: Model): ReadonlyArray<Row> => model.rows

export const cellText = <Row>(
  row: Row,
  columnId: string,
  config: DataGridConfig<Row>,
): string => columnById(config, columnId)?.get(row) ?? ''

export const filteredRows = <Row>(
  model: Model,
  config: DataGridConfig<Row>,
): Array<Row> => {
  const active = model.filters.filter(filter => filter.value !== '')
  return rowsArray<Row>(model).filter(row =>
    active.every(filter =>
      cellText(row, filter.column, config)
        .toLowerCase()
        .includes(filter.value.toLowerCase()),
    ),
  )
}

/* variants whose editor edits the InlineEdit draft */
const draftEditedVariants: ReadonlySet<CellVariant> = new Set([
  'text',
  'number',
  'long-text',
  'url',
])

export const sortedRows = <Row>(
  rows: ReadonlyArray<Row>,
  sorting: ReadonlyArray<{ id: string; desc: boolean }>,
  config: DataGridConfig<Row>,
): ReadonlyArray<Row> => {
  if (sorting.length === 0) return rows
  return [...rows].sort((a, b) => {
    for (const entry of sorting) {
      const av = cellText(a, entry.id, config)
      const bv = cellText(b, entry.id, config)
      let cmp: number
      if (columnById(config, entry.id)?.variant === 'number') {
        cmp = (Number(av) || 0) - (Number(bv) || 0)
      } else {
        cmp = av.localeCompare(bv)
      }
      if (cmp !== 0) return entry.desc ? -cmp : cmp
    }
    return 0
  })
}

/* The rows in the order the grid shows them. Every row index in the model
   (focus, editing, selection, context menu) points into this projection. */
export const displayedRows = <Row>(
  model: Model,
  config: DataGridConfig<Row>,
): ReadonlyArray<Row> =>
  sortedRows(filteredRows(model, config), model.sorting, config)

export const clipboardText = <Row>(
  model: Model,
  config: DataGridConfig<Row>,
  rows = displayedRows(model, config),
): string => {
  const columns = visibleColumns(model)
  const active = gridCell(model.focusedCell, columns)
  const range = CellSelection.selectedBounds(model.cellRange, active)
  return Option.match(range, {
    onNone: () => '',
    onSome: bounds => {
      const selectedColumns = columns.slice(bounds.left, bounds.right + 1)
      return CellSelection.cellsToText(
        rows
          .slice(bounds.top, bounds.bottom + 1)
          .map(row =>
            selectedColumns.map(column => cellText(row, column, config)),
          ),
      )
    },
  })
}

export const gridClipboardAttributes = <Row>(
  model: Model,
  config: DataGridConfig<Row>,
  rows: ReadonlyArray<Row>,
  h: HtmlBuilder<Message>,
) => {
  if (editingCell(model).row >= 0) return []
  const hasFocus = model.focusedCell.row >= 0
  const hasRange = Option.isSome(model.cellRange.maybeRange)
  return [
    ...(hasFocus || hasRange
      ? [h.OnCopyText(clipboardText(model, config, rows))]
      : []),
    ...(hasFocus
      ? [
          h.OnPastePreventDefault(text =>
            Option.some(Message.PastedCells({ text })),
          ),
        ]
      : []),
  ]
}

const pasteCells = <Row>(
  model: Model,
  text: string,
  config: DataGridConfig<Row>,
): Model => {
  const startRow = model.focusedCell.row
  const columns = visibleColumnDefs(model, config)
  const startColumn = columns.findIndex(
    column => column.id === model.focusedCell.column,
  )
  if (startRow < 0 || startColumn < 0) return model
  const displayed = displayedRows(model, config)
  const changes = new Map<string, Row>()
  CellSelection.textToCells(text).forEach((values, rowOffset) => {
    const original = displayed[startRow + rowOffset]
    if (original === undefined) return
    let row: Row = original
    values.forEach((value, offset) => {
      const column = columns[startColumn + offset]
      if (column?.set === undefined || column.get(row) === value) return
      row = column.set(row, value)
    })
    if (row !== original) changes.set(config.rowKey(original), row)
  })
  if (changes.size === 0) return model
  return {
    ...model,
    history: UndoStack.push(model.history, model.rows, config.history),
    rows: rowsArray<Row>(model).map(
      row => changes.get(config.rowKey(row)) ?? row,
    ),
  }
}

export const visibleColumnDefs = <Row>(
  model: Model,
  config: DataGridConfig<Row>,
): Array<DataGridColumn<Row>> =>
  visibleColumns(model)
    .map(id => columnById(config, id))
    .filter((c): c is DataGridColumn<Row> => c !== undefined)

const commitCell = <Row>(
  model: Model,
  row: number,
  columnId: string,
  value: string,
  config: DataGridConfig<Row>,
): Model => {
  const column = columnById(config, columnId)
  const target = displayedRows(model, config)[row]
  if (column === undefined || target === undefined) return model
  if (cellText(target, columnId, config) === value) return model
  const write = column.set ?? ((r: Row): Row => r)
  const snapshot = model.rows
  return {
    ...model,
    history: UndoStack.push(model.history, snapshot, config.history),
    rows: rowsArray<Row>(model).map(r =>
      config.rowKey(r) === config.rowKey(target) ? write(r, value) : r,
    ),
  }
}

const commitFiles = <Row>(
  model: Model,
  row: number,
  columnId: string,
  files: ReadonlyArray<FileCellData>,
  config: DataGridConfig<Row>,
): Model => {
  const column = columnById(config, columnId)
  const target = displayedRows(model, config)[row]
  if (column?.setFiles === undefined || target === undefined) return model
  const writeFiles = column.setFiles
  const snapshot = model.rows
  return {
    ...model,
    history: UndoStack.push(model.history, snapshot, config.history),
    rows: rowsArray<Row>(model).map(r =>
      config.rowKey(r) === config.rowKey(target) ? writeFiles(r, files) : r,
    ),
  }
}

const moveFocus = <Row>(
  model: Model,
  pressedKey: string,
  config: DataGridConfig<Row>,
  ctrl = false,
  direction = model.direction,
): Model => {
  const columns = visibleColumns(model)
  const columnIndex = columns.indexOf(model.focusedCell.column)
  const rows = displayedRows(model, config).length
  const target =
    model.focusedCell.row < 0 || columnIndex < 0
      ? GridFocus.tabStop(GridFocus.init({ id: '' }), {
          rows,
          columns: columns.length,
        })
      : GridFocus.navigate({
          rows,
          columns: columns.length,
          currentCell: { row: model.focusedCell.row, column: columnIndex },
          pressedKey,
          ctrl,
          direction,
          pageSize: pageSize(model),
        })
  return Option.match(target, {
    onNone: () => model,
    onSome: cell => ({
      ...model,
      focusedCell: { row: cell.row, column: columns[cell.column] ?? '' },
    }),
  })
}

export const visibleColumns = (model: Model): Array<string> =>
  model.columnOrder.filter(column => !model.hiddenColumnIds.includes(column))

export const renderedRowIndexes = (
  model: Model,
  rows: number,
  start: number,
  end: number,
): ReadonlyArray<number> => {
  const indexes = Array.from(
    { length: Math.max(0, end - start) },
    (_, offset) => start + offset,
  )
  const focused = model.focusedCell.row
  if (focused >= 0 && focused < rows && !indexes.includes(focused))
    indexes.push(focused)
  return indexes.sort((a, b) => a - b)
}

const emptyCell = { row: -1, column: '' }

/* Any change to the displayed rows (sorting, filtering, an edit to a sort or
   filter key, insertions, deletions, undo/redo) keeps focus, the open editor,
   the selection and the context menu on the same records instead of the same
   indexes. Indexes a message sets refer to the rows the user saw, so
   post-commit navigation lands on the record that was below the edited one. */
const reproject = <Row>(
  before: Model,
  after: Model,
  config: DataGridConfig<Row>,
): Model => {
  const beforeKeys = displayedRows(before, config).map(config.rowKey)
  const afterKeys = displayedRows(after, config).map(config.rowKey)
  if (
    beforeKeys.length === afterKeys.length &&
    beforeKeys.every((key, index) => key === afterKeys[index])
  )
    return after
  const afterIndexes = new Map(afterKeys.map((key, index) => [key, index]))
  const move = (row: number): number => {
    const key = beforeKeys[row]
    return key === undefined ? -1 : (afterIndexes.get(key) ?? -1)
  }
  const cell = (current: { row: number; column: string }) => {
    const row = move(current.row)
    return row === -1 ? emptyCell : { row, column: current.column }
  }
  const remappedEdit = cell(editingCell(after))
  const contextRow = move(after.contextMenu.row)
  return {
    ...after,
    focusedCell: cell(after.focusedCell),
    cellRange: {
      maybeRange: Option.flatMap(after.cellRange.maybeRange, range => {
        const moveRangeCell = (
          current: CellSelection.Cell,
        ): Option.Option<CellSelection.Cell> => {
          const row = move(current.row)
          return row === -1
            ? Option.none()
            : Option.some({ row, column: current.column })
        }
        return Option.flatMap(moveRangeCell(range.anchor), anchor =>
          Option.map(moveRangeCell(range.end), end => ({ anchor, end })),
        )
      }),
    },
    selectedRanges: [],
    inlineEdit:
      remappedEdit.row === -1
        ? InlineEdit.init()
        : {
            ...after.inlineEdit,
            maybeEditingId: Option.some(cellId(remappedEdit)),
          },
    selectedRowIndexes: after.selectedRowIndexes
      .map(move)
      .filter(index => index !== -1),
    lastSelectedRowIndex: move(after.lastSelectedRowIndex),
    contextMenu:
      contextRow === -1
        ? { ...after.contextMenu, open: false, row: -1 }
        : { ...after.contextMenu, row: contextRow },
  }
}

const cellId = (cell: CellAddress): string =>
  JSON.stringify([cell.row, cell.column])

const CellId = S.fromJsonString(S.Tuple([S.Number, S.String]))

const cellAddress = (id: string): CellAddress =>
  Option.match(S.decodeUnknownOption(CellId)(id), {
    onNone: () => emptyCell,
    onSome: ([row, column]) => ({ row, column }),
  })

export const editingCell = (model: Model): CellAddress =>
  Option.match(model.inlineEdit.maybeEditingId, {
    onNone: () => emptyCell,
    onSome: cellAddress,
  })

const inlineEditOptions = <Row>(
  model: Model,
  config: DataGridConfig<Row>,
): InlineEdit.Options => ({
  value: id => {
    const address = cellAddress(id)
    const row = displayedRows(model, config)[address.row]
    return row === undefined ? '' : cellText(row, address.column, config)
  },
})

export const update = <Row>(
  model: Model,
  message: Message,
  config: DataGridConfig<Row>,
): Model => {
  const next = applyMessage(model, message, config)
  return next === model ? next : reproject(model, next, config)
}

const applyMessage = <Row>(
  model: Model,
  message: Message,
  config: DataGridConfig<Row>,
  startReason: InlineEdit.Reason = 'programmatic',
): Model => {
  switch (message._tag) {
    case 'FocusedCell':
      return {
        ...model,
        focusedCell: { row: message.row, column: message.column },
        cellRange: rangeBehavior(model, config).clear(model.cellRange),
      }
    case 'StartedEditing': {
      const rows = displayedRows(model, config)
      const column = columnById(config, message.column)
      /* boolean cells toggle immediately — tablecn's checkbox cell is the
         editor itself, there is no separate edit mode for it */
      if (column?.variant === 'checkbox') {
        const target = rows[message.row]
        if (target === undefined) return model
        const checked = column.getBoolean?.(target) ?? false
        return commitCell(
          model,
          message.row,
          message.column,
          checked ? 'false' : 'true',
          config,
        )
      }
      /* date cells: reopen the cell calendar on the value's month — like
         tablecn's DateCell which seeds react-day-picker with the cell date */
      const target = rows[message.row]
      const viewDate =
        target === undefined
          ? Option.none()
          : dateFromISO(cellText(target, message.column, config))
      const cellCalendar =
        column?.variant === 'date'
          ? CalendarPrimitive.init({
              id: 'data-grid-cell-calendar',
              today: today(),
              ...(Option.isSome(viewDate)
                ? { initialViewDate: viewDate.value }
                : {}),
            })
          : model.cellCalendar
      return {
        ...model,
        cellCalendar,
        inlineEdit: InlineEdit.update(
          model.inlineEdit,
          InlineEdit.Message.RequestedStart({
            id: cellId({ row: message.row, column: message.column }),
            reason: message.seed === '' ? startReason : 'type',
            maybeText:
              message.seed === '' ? Option.none() : Option.some(message.seed),
          }),
          inlineEditOptions(model, config),
        ).model,
      }
    }
    case 'ChangedDraft':
      return {
        ...model,
        inlineEdit: InlineEdit.update(
          model.inlineEdit,
          InlineEdit.Message.ChangedDraft({ value: message.value }),
          inlineEditOptions(model, config),
        ).model,
      }
    case 'CommittedDraft': {
      const address = editingCell(model)
      const next = InlineEdit.update(
        model.inlineEdit,
        InlineEdit.Message.RequestedEnd({
          reason:
            message.move === 'down'
              ? 'enter-key'
              : message.move === 'right'
                ? 'tab-key'
                : 'focus-out',
        }),
        inlineEditOptions(model, config),
      )
      const committed =
        next.outMessage?._tag === 'Committed' &&
        draftEditedVariants.has(
          columnById(config, address.column)?.variant ?? 'text',
        )
          ? commitCell(
              model,
              address.row,
              address.column,
              next.outMessage.text,
              config,
            )
          : model
      const moved =
        message.move === 'down'
          ? moveFocus(committed, 'ArrowDown', config)
          : message.move === 'right'
            ? moveFocus(committed, 'ArrowRight', config, false, 'ltr')
            : committed
      return { ...moved, inlineEdit: next.model }
    }
    case 'CanceledEdit':
      return {
        ...model,
        inlineEdit: InlineEdit.update(
          model.inlineEdit,
          InlineEdit.Message.RequestedCancel({}),
          inlineEditOptions(model, config),
        ).model,
      }
    case 'CompletedEditorFocus':
      return model
    case 'SetCellValue':
      return commitCell(
        model,
        message.row,
        message.column,
        message.value,
        config,
      )
    case 'ToggledCellBoolean': {
      const column = columnById(config, message.column)
      const target = displayedRows(model, config)[message.row]
      if (column === undefined || target === undefined) return model
      const checked = column.getBoolean?.(target) ?? false
      return commitCell(
        model,
        message.row,
        message.column,
        checked ? 'false' : 'true',
        config,
      )
    }
    case 'AppliedCellOption': {
      const committed = commitCell(
        model,
        message.row,
        message.column,
        message.value,
        config,
      )
      return { ...committed, inlineEdit: InlineEdit.init() }
    }
    case 'ToggledCellOption': {
      const column = columnById(config, message.column)
      const target = displayedRows(model, config)[message.row]
      if (column === undefined || target === undefined) return model
      const current = column.getOptions?.(target) ?? []
      const next = current.includes(message.option)
        ? current.filter(option => option !== message.option)
        : [...current, message.option]
      return commitCell(
        model,
        message.row,
        message.column,
        next.join(', '),
        config,
      )
    }
    case 'ClearedCellOptions':
      return commitCell(model, message.row, message.column, '', config)
    case 'GotCellCalendarMessage': {
      const next = CalendarPrimitive.update(model.cellCalendar, message.message)
      if (next.outMessage !== undefined) {
        switch (next.outMessage._tag) {
          case 'SelectedDate': {
            const address = editingCell(model)
            const committed = commitCell(
              model,
              address.row,
              address.column,
              dateToISO(next.outMessage.date),
              config,
            )
            return {
              ...committed,
              cellCalendar: next.model,
              inlineEdit: InlineEdit.init(),
            }
          }
          default:
            break
        }
      }
      return { ...model, cellCalendar: next.model }
    }
    case 'PickedCellFiles': {
      const address = editingCell(model)
      if (address.row === -1) return model
      const column = columnById(config, address.column)
      const target = displayedRows(model, config)[address.row]
      if (column === undefined || target === undefined) return model
      const next: Array<FileCellData> = message.files.map((file, index) => ({
        id: `${config.rowKey(target)}-upload-${String(Date.now())}-${String(index)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        url: file.url,
      }))
      return commitFiles(
        model,
        address.row,
        address.column,
        [...(column.getFiles?.(target) ?? []), ...next],
        config,
      )
    }
    case 'RemovedCellFile': {
      const column = columnById(config, message.column)
      const target = displayedRows(model, config)[message.row]
      if (column === undefined || target === undefined) return model
      return commitFiles(
        model,
        message.row,
        message.column,
        (column.getFiles?.(target) ?? []).filter(
          file => file.id !== message.fileId,
        ),
        config,
      )
    }
    case 'ClearedSelection':
      return {
        ...model,
        selectedRanges: [],
        selectedRowIndexes: [],
        cellRange: rangeBehavior(model, config).clear(model.cellRange),
      }
    case 'SelectedCell':
      return {
        ...model,
        focusedCell: { row: message.row, column: message.column },
        cellRange: rangeBehavior(model, config).clear(model.cellRange),
      }
    case 'SelectedRange': {
      const endAddress = { row: message.row, column: message.column }
      const columns = visibleColumns(model)
      const end = gridCell(endAddress, columns)
      const active = gridCell(model.focusedCell, columns)
      if (Option.isNone(end)) return model
      const behavior = rangeBehavior(model, config)
      const cellRange =
        message.extend && Option.isSome(active)
          ? behavior.extend(model.cellRange, active.value, end.value)
          : behavior.select(
              model.cellRange,
              Option.some({ anchor: end.value, end: end.value }),
            )
      return {
        ...model,
        focusedCell: endAddress,
        cellRange,
      }
    }
    case 'SelectedRowIndex': {
      const index = message.index
      if (message.shiftKey && model.lastSelectedRowIndex !== -1) {
        const [lo, hi] = [
          Math.min(model.lastSelectedRowIndex, index),
          Math.max(model.lastSelectedRowIndex, index),
        ]
        const range = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
        const selected = new Set(model.selectedRowIndexes)
        for (const i of range) selected.add(i)
        return {
          ...model,
          selectedRowIndexes: [...selected],
          lastSelectedRowIndex: index,
        }
      }
      const isSelected = model.selectedRowIndexes.includes(index)
      return {
        ...model,
        lastSelectedRowIndex: index,
        selectedRowIndexes: isSelected
          ? model.selectedRowIndexes.filter(i => i !== index)
          : [...model.selectedRowIndexes, index],
      }
    }
    case 'ToggledAllRows': {
      if (!message.checked) return { ...model, selectedRowIndexes: [] }
      return {
        ...model,
        selectedRowIndexes: displayedRows(model, config).map((_, i) => i),
      }
    }
    case 'SetSorting':
      return {
        ...model,
        sorting:
          message.column === ''
            ? []
            : [{ id: message.column, desc: message.desc }],
        openPanel: '',
      }
    case 'RemovedSort':
      return {
        ...model,
        sorting: model.sorting.filter(s => s.id !== message.column),
        openPanel: '',
      }
    case 'HidColumn':
      return {
        ...model,
        hiddenColumnIds: model.hiddenColumnIds.includes(message.column)
          ? model.hiddenColumnIds
          : [...model.hiddenColumnIds, message.column],
        cellRange: CellSelection.init(),
        openPanel: '',
      }
    case 'ToggledSort': {
      const existing = model.sorting.find(e => e.id === message.column)
      if (existing === undefined)
        return { ...model, sorting: [{ id: message.column, desc: false }] }
      if (!existing.desc)
        return {
          ...model,
          sorting: [{ id: message.column, desc: true }],
        }
      return { ...model, sorting: [] }
    }
    case 'AddedFilter':
      return {
        ...model,
        filters: [
          ...model.filters.filter(f => f.column !== message.column),
          { column: message.column, value: message.value },
        ],
      }
    case 'RemovedFilter':
      return {
        ...model,
        filters: model.filters.filter(f => f.column !== message.column),
      }
    case 'ToggledColumnHidden':
      return {
        ...model,
        hiddenColumnIds: model.hiddenColumnIds.includes(message.column)
          ? model.hiddenColumnIds.filter(c => c !== message.column)
          : [...model.hiddenColumnIds, message.column],
        cellRange: CellSelection.init(),
      }
    case 'SetRowHeight':
      return { ...model, rowHeight: message.height, openPanel: '' }
    case 'SetPanel':
      return {
        ...model,
        openPanel: model.openPanel === message.panel ? '' : message.panel,
      }
    case 'OpenedContextMenu':
      return {
        ...model,
        contextMenu: {
          open: true,
          x: message.x,
          y: message.y,
          row: message.row,
          column: message.column,
        },
        focusedCell: { row: message.row, column: message.column },
      }
    case 'ClosedContextMenu':
      return { ...model, contextMenu: { ...model.contextMenu, open: false } }
    case 'PastedCells':
      return pasteCells(model, message.text, config)
    case 'AppliedContextAction': {
      const menu = model.contextMenu
      const closed = {
        ...model,
        contextMenu: { ...menu, open: false },
      }
      switch (message.action) {
        case 'clear-cell':
          return commitCell(closed, menu.row, menu.column, '', config)
        case 'add-row-above':
          return insertRow(closed, menu.row, config)
        case 'add-row-below':
          return insertRow(closed, menu.row + 1, config)
        case 'delete-row':
          return deleteRow(closed, menu.row, config)
        default:
          return closed
      }
    }
    case 'AddedRow':
      return insertRow(model, displayedRows(model, config).length, config)
    case 'AddedRowAt':
      return insertRow(model, message.index, config)
    case 'DeletedRows': {
      const rows = displayedRows(model, config)
      const keys = new Set(
        message.indexes
          .map(index => rows[index])
          .filter((row): row is Row => row !== undefined)
          .map(row => config.rowKey(row)),
      )
      return {
        ...model,
        history: UndoStack.push(model.history, model.rows, config.history),
        rows: rowsArray<Row>(model).filter(
          row => !keys.has(config.rowKey(row)),
        ),
        selectedRowIndexes: [],
      }
    }
    case 'ToggledSearch':
      return {
        ...model,
        searchOpen: !model.searchOpen,
        searchQuery: model.searchOpen ? model.searchQuery : '',
        matchIndex: 0,
      }
    case 'ChangedSearchQuery':
      return { ...model, searchQuery: message.value, matchIndex: 0 }
    case 'SetMatchIndex':
      return { ...model, matchIndex: message.index }
    case 'NavigatedMatch': {
      const matches = searchMatches(model, config)
      if (matches.length === 0) return model
      const delta = message.direction === 'prev' ? -1 : 1
      return {
        ...model,
        matchIndex:
          (model.matchIndex + delta + matches.length) % matches.length,
      }
    }
    case 'Undo': {
      if (!UndoStack.canUndo(model.history)) return model
      const result = UndoStack.undo(model.history, model.rows)
      return {
        ...model,
        history: result.model,
        rows: result.present,
      }
    }
    case 'Redo': {
      if (!UndoStack.canRedo(model.history)) return model
      const result = UndoStack.redo(model.history, model.rows)
      return {
        ...model,
        history: result.model,
        rows: result.present,
      }
    }
    case 'SetDirection':
      return { ...model, direction: message.direction }
    case 'GridKey':
      return onGridKey(
        model,
        message.key,
        message.ctrl || message.meta,
        message.shift,
        config,
      )
    case 'Scrolled':
      return { ...model, scrollTop: message.scrollTop }
    case 'SetViewportHeight':
      return { ...model, viewportHeight: message.height }
  }
}

const navigateSelection = <Row>(
  model: Model,
  key: string,
  config: DataGridConfig<Row>,
  extend: boolean,
  ctrl = false,
  direction = model.direction,
): Model => {
  const next = moveFocus(model, key, config, ctrl, direction)
  if (next === model) return model

  const columns = visibleColumns(model)
  const active = gridCell(model.focusedCell, columns)
  const end = gridCell(next.focusedCell, columns)
  const behavior = rangeBehavior(model, config)
  if (extend && Option.isSome(active)) {
    const keyed = behavior.applyKey(model.cellRange, {
      key,
      ctrl,
      meta: false,
      shift: true,
      direction,
      active: active.value,
    })
    if (Option.isSome(keyed)) return { ...next, cellRange: keyed.value.model }
  }
  const extendedEnd = Option.match(model.cellRange.maybeRange, {
    onNone: () => end,
    onSome: range =>
      Option.flatMap(end, nextEnd =>
        Option.map(active, activeCell => ({
          row: range.end.row + nextEnd.row - activeCell.row,
          column: range.end.column + nextEnd.column - activeCell.column,
        })),
      ),
  })
  return {
    ...next,
    cellRange:
      extend && Option.isSome(active) && Option.isSome(extendedEnd)
        ? behavior.extend(model.cellRange, active.value, extendedEnd.value)
        : behavior.clear(model.cellRange),
  }
}

const onGridKey = <Row>(
  model: Model,
  key: string,
  ctrl: boolean,
  shift: boolean,
  config: DataGridConfig<Row>,
): Model => {
  const isEditing = editingCell(model).row !== -1
  if (ctrl) {
    switch (key.toLowerCase()) {
      case 'home':
      case 'end':
        return isEditing
          ? model
          : navigateSelection(model, key, config, shift, true)
      case 'f':
        return applyMessage(model, Message.ToggledSearch({}), config)
      case 'z':
        return shift
          ? applyMessage(model, Message.Redo({}), config)
          : applyMessage(model, Message.Undo({}), config)
      case 'y':
        return applyMessage(model, Message.Redo({}), config)
      case 'a': {
        if (isEditing) return model
        const selectedRows = applyMessage(
          model,
          Message.ToggledAllRows({ checked: true }),
          config,
        )
        return {
          ...selectedRows,
          cellRange: rangeBehavior(model, config).selectAll(model.cellRange),
        }
      }
      case ' ':
        return isEditing || shift
          ? model
          : updateRangeWithKey(model, key, true, false, config)
      default:
        return model
    }
  }
  if (isEditing) {
    const message = InlineEdit.inputKey({
      key,
      shift,
      isMultiline: false,
      isComposing: false,
    })
    if (Option.isNone(message)) return model
    if (message.value._tag === 'RequestedCancel')
      return applyMessage(model, Message.CanceledEdit({}), config)
    if (message.value._tag !== 'RequestedEnd') return model
    const move =
      message.value.reason === 'enter-key'
        ? 'down'
        : message.value.reason === 'tab-key'
          ? 'right'
          : 'none'
    return applyMessage(model, Message.CommittedDraft({ move }), config)
  }
  if (key === ' ' && shift)
    return updateRangeWithKey(model, key, false, true, config)
  switch (key) {
    case 'Home':
    case 'End':
    case 'PageUp':
    case 'PageDown':
      return navigateSelection(model, key, config, shift)
    case 'Escape':
      if (model.searchOpen)
        return applyMessage(model, Message.ToggledSearch({}), config)
      if (model.contextMenu.open)
        return applyMessage(model, Message.ClosedContextMenu({}), config)
      return applyMessage(model, Message.ClearedSelection({}), config)
    case 'ArrowUp':
    case 'ArrowDown':
    case 'ArrowLeft':
    case 'ArrowRight':
      return navigateSelection(model, key, config, shift)
    case 'Tab':
      return navigateSelection(
        model,
        shift ? 'ArrowLeft' : 'ArrowRight',
        config,
        false,
        false,
        'ltr',
      )
    case 'Delete':
    case 'Backspace': {
      if (model.focusedCell.row === -1) return model
      const rows = [...model.selectedRowIndexes]
      if (rows.length > 1)
        return applyMessage(
          model,
          Message.DeletedRows({ indexes: rows }),
          config,
        )
      return commitCell(
        model,
        model.focusedCell.row,
        model.focusedCell.column,
        '',
        config,
      )
    }
    default: {
      const start =
        key === ' '
          ? Option.some({
              reason: 'type' as const,
              maybeText: Option.some(key),
            })
          : InlineEdit.startKey({ key, ctrl, meta: false, alt: false })
      if (Option.isSome(start) && model.focusedCell.row !== -1) {
        return applyMessage(
          model,
          Message.StartedEditing({
            row: model.focusedCell.row,
            column: model.focusedCell.column,
            seed: Option.getOrElse(start.value.maybeText, () => ''),
          }),
          config,
          start.value.reason,
        )
      }
      return model
    }
  }
}

const MountMessage = defineMessageUnion({
  GridKeydown: {
    key: S.String,
    ctrl: S.Boolean,
    shift: S.Boolean,
    meta: S.Boolean,
  },
  GridRangeExtended: { row: S.Number, column: S.String },
  GridContextMenu: {
    x: S.Number,
    y: S.Number,
    row: S.Number,
    column: S.String,
  },
  GridScrolled: {
    scrollTop: S.Number,
  },
  GridViewportHeight: { height: S.Number },
})

const EditorMountMessage = defineMessageUnion({
  GridEditorFocused: {},
})
export type MountMessage = typeof MountMessage.Type

export const GridKeys = Mount.defineStream('TablecnGridKeys', {
  args: {},
  messages: [
    MountMessage.GridKeydown,
    MountMessage.GridRangeExtended,
    MountMessage.GridContextMenu,
    MountMessage.GridScrolled,
    MountMessage.GridViewportHeight,
  ],
  execute: ({ element }) =>
    Stream.callback<MountMessage>(queue =>
      Effect.gen(function* () {
        yield* Effect.acquireRelease(
          Effect.sync(() => {
            if (!(element instanceof HTMLElement)) return undefined
            const stopObservingFocus = GridFocus.observeActiveDescendant(
              element,
              cell => {
                const header = element.querySelector<HTMLElement>(
                  '[data-slot="grid-header"]',
                )
                const footer = element.querySelector<HTMLElement>(
                  '[data-slot="grid-footer"]',
                )
                cell.style.scrollMarginBlockStart = `${header?.offsetHeight ?? 0}px`
                cell.style.scrollMarginBlockEnd = `${footer?.offsetHeight ?? 0}px`
                cell.scrollIntoView({ block: 'nearest', inline: 'nearest' })
              },
            )
            const onKeyDown = (event: KeyboardEvent): void => {
              const target =
                event.target instanceof HTMLElement ? event.target : null
              const inEditor =
                target !== null &&
                (target.tagName === 'INPUT' ||
                  target.tagName === 'TEXTAREA' ||
                  target.isContentEditable)
              if (
                event.key === ' ' &&
                target?.closest('button, select, a[href]')
              )
                return
              const printable = event.key.length === 1
              /* while an input/editor owns the event only Enter/Escape/Tab
                 belong to the grid — printable keys and ctrl/meta text
                 combos (select-all, undo, find) stay with the input */
              if (inEditor && !['Enter', 'Escape', 'Tab'].includes(event.key))
                return
              const handled =
                event.ctrlKey ||
                event.metaKey ||
                [
                  'ArrowUp',
                  'ArrowDown',
                  'ArrowLeft',
                  'ArrowRight',
                  'Home',
                  'End',
                  'PageUp',
                  'PageDown',
                  'Tab',
                  'Enter',
                  'Escape',
                  'Delete',
                  'Backspace',
                  'F2',
                ].includes(event.key) ||
                printable
              if (!handled) return
              if (
                ['Home', 'End', 'PageUp', 'PageDown'].includes(event.key) ||
                ((event.ctrlKey || event.metaKey) &&
                  event.key.toLowerCase() === 'a') ||
                (!event.ctrlKey &&
                  !event.metaKey &&
                  (event.key.startsWith('Arrow') ||
                    event.key === ' ' ||
                    event.key === 'Tab' ||
                    event.key === 'Delete' ||
                    event.key === 'Backspace' ||
                    event.key === 'F2'))
              )
                event.preventDefault()
              Queue.offerUnsafe(
                queue,
                MountMessage.GridKeydown({
                  key: event.key,
                  ctrl: event.ctrlKey,
                  shift: event.shiftKey,
                  meta: event.metaKey,
                }),
              )
            }
            type RangeDrag = Readonly<{
              pointerId: number
              startX: number
              startY: number
              last: CellAddress
            }>
            let rangeDrag: RangeDrag | undefined
            const cellAt = (
              target: EventTarget | null,
            ): CellAddress | undefined => {
              if (!(target instanceof Element)) return
              if (
                target.closest(
                  'button, input, select, textarea, a, [contenteditable]',
                )
              )
                return
              const cell = target.closest<HTMLElement>(
                '[data-row-index][data-column-id]',
              )
              if (cell?.closest('[role="grid"]') !== element) return
              const row = Number(cell.dataset['rowIndex'])
              const column = cell.dataset['columnId']
              return Number.isInteger(row) && row >= 0 && column !== undefined
                ? { row, column }
                : undefined
            }
            const sendRange = (cell: CellAddress): void => {
              Queue.offerUnsafe(queue, MountMessage.GridRangeExtended(cell))
            }
            const onRangeMouseDown = (event: MouseEvent): void => {
              if (event.button !== 0 || !event.shiftKey) return
              const cell = cellAt(event.target)
              if (cell === undefined) return
              event.preventDefault()
              event.stopPropagation()
              sendRange(cell)
            }
            const onRangePointerDown = (event: PointerEvent): void => {
              if (
                event.button !== 0 ||
                event.pointerType !== 'mouse' ||
                event.shiftKey
              )
                return
              const cell = cellAt(event.target)
              if (cell === undefined) return
              rangeDrag = {
                pointerId: event.pointerId,
                startX: event.clientX,
                startY: event.clientY,
                last: cell,
              }
            }
            const onRangePointerMove = (event: PointerEvent): void => {
              const drag = rangeDrag
              if (drag?.pointerId !== event.pointerId) return
              if ((event.buttons & 1) === 0) {
                rangeDrag = undefined
                return
              }
              if (
                Math.hypot(
                  event.clientX - drag.startX,
                  event.clientY - drag.startY,
                ) < 3
              )
                return
              const cell = cellAt(event.target)
              if (
                cell === undefined ||
                (cell.row === drag.last.row && cell.column === drag.last.column)
              )
                return
              rangeDrag = { ...drag, last: cell }
              sendRange(cell)
            }
            const onRangePointerEnd = (event: PointerEvent): void => {
              if (rangeDrag?.pointerId === event.pointerId)
                rangeDrag = undefined
            }
            const onContextMenu = (event: MouseEvent): void => {
              const target =
                event.target instanceof Element
                  ? event.target.closest('[data-row-index][data-column-id]')
                  : null
              if (!(target instanceof HTMLElement)) return
              event.preventDefault()
              Queue.offerUnsafe(
                queue,
                MountMessage.GridContextMenu({
                  x: event.clientX,
                  y: event.clientY,
                  row: Number(target.dataset['rowIndex'] ?? -1),
                  column: target.dataset['columnId'] ?? '',
                }),
              )
            }
            const onScroll = (): void => {
              Queue.offerUnsafe(
                queue,
                MountMessage.GridScrolled({ scrollTop: element.scrollTop }),
              )
            }
            const onResize = (): void => {
              Queue.offerUnsafe(
                queue,
                MountMessage.GridViewportHeight({
                  height: window.innerHeight,
                }),
              )
            }
            Queue.offerUnsafe(
              queue,
              MountMessage.GridViewportHeight({ height: window.innerHeight }),
            )
            element.addEventListener('keydown', onKeyDown)
            element.addEventListener('mousedown', onRangeMouseDown, true)
            element.addEventListener('pointerdown', onRangePointerDown)
            element.addEventListener('pointermove', onRangePointerMove)
            window.addEventListener('pointerup', onRangePointerEnd)
            window.addEventListener('pointercancel', onRangePointerEnd)
            element.addEventListener('contextmenu', onContextMenu)
            element.addEventListener('scroll', onScroll, { passive: true })
            window.addEventListener('resize', onResize)
            return {
              onKeyDown,
              onRangeMouseDown,
              onRangePointerDown,
              onRangePointerMove,
              onRangePointerEnd,
              onContextMenu,
              onScroll,
              onResize,
              stopObservingFocus,
            }
          }),
          resource =>
            Effect.sync(() => {
              if (resource === undefined || !(element instanceof HTMLElement))
                return
              element.removeEventListener('keydown', resource.onKeyDown)
              element.removeEventListener(
                'mousedown',
                resource.onRangeMouseDown,
                true,
              )
              element.removeEventListener(
                'pointerdown',
                resource.onRangePointerDown,
              )
              element.removeEventListener(
                'pointermove',
                resource.onRangePointerMove,
              )
              window.removeEventListener(
                'pointerup',
                resource.onRangePointerEnd,
              )
              window.removeEventListener(
                'pointercancel',
                resource.onRangePointerEnd,
              )
              element.removeEventListener('contextmenu', resource.onContextMenu)
              element.removeEventListener('scroll', resource.onScroll)
              window.removeEventListener('resize', resource.onResize)
              resource.stopObservingFocus()
            }),
        )
        return yield* Effect.never
      }),
    ),
})

export const gridMountMessage = (message: MountMessage): Message => {
  switch (message._tag) {
    case 'GridKeydown':
      return Message.GridKey({
        key: message.key,
        ctrl: message.ctrl,
        shift: message.shift,
        meta: message.meta,
      })
    case 'GridRangeExtended':
      return Message.SelectedRange({
        row: message.row,
        column: message.column,
        extend: true,
      })
    case 'GridContextMenu':
      return Message.OpenedContextMenu({
        x: message.x,
        y: message.y,
        row: message.row,
        column: message.column,
      })
    case 'GridViewportHeight':
      return Message.SetViewportHeight({ height: message.height })
    case 'GridScrolled':
      return Message.Scrolled({ scrollTop: message.scrollTop })
  }
}

export const gridKeysMount = <Msg>(
  toParentMessage: (message: MountMessage) => Msg,
) => Mount.mapMessage(GridKeys({}), toParentMessage)

/* autofocus only applies on initial page load, so the mount focuses the
   editor when it enters the DOM. Removing a focused editor drops focus to
   <body>, where grid keys never arrive; on release the grid takes focus back
   unless the user's last pointer press landed outside it. */
export const FocusCellEditor = Mount.defineStream('FocusCellEditor', {
  args: {},
  messages: [EditorMountMessage.GridEditorFocused],
  execute: ({ element }) =>
    Stream.callback<typeof EditorMountMessage.Type>(queue =>
      Effect.gen(function* () {
        yield* Effect.acquireRelease(
          Effect.sync(() => {
            if (!(element instanceof HTMLElement)) return undefined
            const grid = element.closest<HTMLElement>('[role="grid"]')
            const state = { pointedOutside: false }
            const onPointerDown = (event: PointerEvent): void => {
              if (!(event.target instanceof Node) || grid === null) return
              state.pointedOutside = !grid.contains(event.target)
            }
            document.addEventListener('pointerdown', onPointerDown, true)
            /* a rebuilt editor (its row moved) must not take focus back from
               a control outside the grid the user is typing into */
            const active = document.activeElement
            if (
              grid === null ||
              active === null ||
              active === document.body ||
              grid.contains(active)
            )
              element.focus()
            Queue.offerUnsafe(queue, EditorMountMessage.GridEditorFocused({}))
            return { grid, state, onPointerDown }
          }),
          resource =>
            Effect.sync(() => {
              if (resource === undefined) return
              document.removeEventListener(
                'pointerdown',
                resource.onPointerDown,
                true,
              )
              const { grid, state } = resource
              /* release can run before the editor leaves the DOM */
              requestAnimationFrame(() => {
                const active = document.activeElement
                if (
                  grid !== null &&
                  grid.isConnected &&
                  !state.pointedOutside &&
                  (active === null || active === document.body)
                )
                  grid.focus({ preventScroll: true })
              })
            }),
        )
        return yield* Effect.never
      }),
    ),
})

export const gridEditorFocusMount = <Msg>(toParentMessage: () => Msg) =>
  Mount.mapMessage(FocusCellEditor({}), toParentMessage)

/* Radix-style collision fit for editor popups: if the popup would render
   off the viewport edge, re-anchor it to the cell's other inline edge or
   flip it above the cell. Pure DOM adjustment — no model state. */
const EditorPopupFit = Mount.define('EditorPopupFit', {
  args: {},
  messages: [EditorMountMessage.GridEditorFocused],
  execute: ({ element }) =>
    Effect.sync(() => {
      if (element instanceof HTMLElement) {
        const rect = element.getBoundingClientRect()
        const vw = document.documentElement.clientWidth
        const vh = document.documentElement.clientHeight
        if (rect.right > vw - 4) {
          element.style.insetInlineStart = 'auto'
          element.style.insetInlineEnd = '0'
        } else if (rect.left < 4) {
          element.style.insetInlineEnd = 'auto'
          element.style.insetInlineStart = '0'
        }
        if (rect.bottom > vh - 4) {
          element.style.top = 'auto'
          element.style.bottom = '100%'
          element.style.marginTop = '0'
          element.style.marginBottom = '0.125rem'
        }
      }
      return EditorMountMessage.GridEditorFocused({})
    }),
})

export const cellEditorPopupFitMount = <Msg>(toParentMessage: () => Msg) =>
  Mount.mapMessage(EditorPopupFit({}), toParentMessage)

const FilePickerMessage = defineMessageUnion({
  FilesPicked: {
    files: S.Array(
      S.Struct({
        name: S.String,
        size: S.Number,
        type: S.String,
        url: S.String,
      }),
    ),
  },
})

/* native <input type=file> change → picked File objects become plain
   FileCellData-shaped payloads the update can store on the row */
export const CellFilePicker = Mount.defineStream('TablecnGridFilePicker', {
  args: {},
  messages: [FilePickerMessage.FilesPicked],
  execute: ({ element }) =>
    Stream.callback<typeof FilePickerMessage.Type>(queue =>
      Effect.gen(function* () {
        yield* Effect.acquireRelease(
          Effect.sync(() => {
            if (!(element instanceof HTMLInputElement)) return undefined
            const onChange = (): void => {
              const picked = Array.from(element.files ?? []).map(file => ({
                name: file.name,
                size: file.size,
                type: file.type,
                url: URL.createObjectURL(file),
              }))
              if (picked.length > 0)
                Queue.offerUnsafe(
                  queue,
                  FilePickerMessage.FilesPicked({ files: picked }),
                )
              element.value = ''
            }
            element.addEventListener('change', onChange)
            return () => {
              element.removeEventListener('change', onChange)
            }
          }),
          cleanup =>
            Effect.sync(() => {
              cleanup?.()
            }),
        )
        return Effect.void
      }),
    ),
})

export const cellFilePickerMount = <Msg>(
  toParentMessage: (message: typeof FilePickerMessage.Type) => Msg,
) => Mount.mapMessage(CellFilePicker({}), toParentMessage)

const insertRow = <Row>(
  model: Model,
  index: number,
  config: DataGridConfig<Row>,
): Model => {
  const rows = displayedRows(model, config)
  const key = `row_new_${String(Date.now())}`
  const target = rows[index]
  if (target === undefined) {
    /* append at end of the underlying array */
    return {
      ...model,
      history: UndoStack.push(model.history, model.rows, config.history),
      rows: [...model.rows, config.createRow(key)],
    }
  }
  const targetKey = config.rowKey(target)
  const rawIndex = rowsArray<Row>(model).findIndex(
    r => config.rowKey(r) === targetKey,
  )
  const nextRows = [...model.rows]
  nextRows.splice(
    rawIndex === -1 ? nextRows.length : rawIndex,
    0,
    config.createRow(key),
  )
  return {
    ...model,
    history: UndoStack.push(model.history, model.rows, config.history),
    rows: nextRows,
  }
}

const deleteRow = <Row>(
  model: Model,
  index: number,
  config: DataGridConfig<Row>,
): Model => {
  const target = displayedRows(model, config)[index]
  if (target === undefined) return model
  const targetKey = config.rowKey(target)
  return {
    ...model,
    history: UndoStack.push(model.history, model.rows, config.history),
    rows: rowsArray<Row>(model).filter(r => config.rowKey(r) !== targetKey),
  }
}

export interface GridMatch {
  row: number
  column: string
}

export const searchMatches = <Row>(
  model: Model,
  config: DataGridConfig<Row>,
): Array<GridMatch> => {
  const query = model.searchQuery.trim().toLowerCase()
  if (query === '') return []
  const columns = visibleColumns(model)
  const matches: Array<GridMatch> = []
  displayedRows(model, config).forEach((row, rowIndex) => {
    for (const column of columns) {
      if (cellText(row, column, config).toLowerCase().includes(query)) {
        matches.push({ row: rowIndex, column })
      }
    }
  })
  return matches
}
