import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import {
  DataGridBehavior,
  DataGridMessage as Message,
  defaultDataGridBehaviorLabels,
  defaultDataGridNumberErrorText,
  rowHeightIds,
  type CellAddress,
  type DataGridRow,
  type FileCellData,
  type GridColumn,
  type RowHeightId,
} from '../behaviors/data-grid'
import { PopoverBehavior } from '../behaviors/popover'
import { calendarClasses, calendarView, type CalendarLabels } from './calendar'
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  EyeOff,
  Plus,
  X,
} from '../behaviors/icon-nodes'
import { IconSvg } from './icon'
import { MenuPopup, menuStyles } from './dropdown-menu'
import { cn } from '../lib/cn'
export * from '../behaviors/data-grid'

type Options<Msg> = Parameters<typeof DataGridBehavior<Msg>>[1]
export type DataGridColumn<Row, Msg = never, R = never> = GridColumn & {
  readonly width: number
  readonly icon?: View.Input<Msg, R>
  readonly get: (row: Row) => string
  readonly set?: (row: Row, value: string) => Row
  readonly getBoolean?: (row: Row) => boolean
  readonly getOptions?: (row: Row) => readonly string[]
  readonly getFiles?: (row: Row) => readonly FileCellData[]
  readonly setFiles?: (row: Row, files: readonly FileCellData[]) => Row
}
export type DataGridConfig<Row> = Readonly<{
  columns: readonly DataGridColumn<Row>[]
  rowKey: (row: Row) => string
  createRow?: (key: string) => Row
}>
export type DataGridProps<Row, Msg, R = never> = Omit<
  Options<Msg>,
  'props' | 'view' | 'fallback'
> & {
  /** Seed rows for this grid instance. Use a new key when replacing the dataset. */
  readonly rows: readonly Row[]
  readonly columns: readonly DataGridColumn<Row, Msg, R>[]
  readonly rowKey: (row: Row) => string
  readonly createRow?: (key: string) => Row
  readonly id?: string
  readonly direction?: 'ltr' | 'rtl'
  readonly height?: number
  readonly defaultRowHeight?: RowHeightId
  readonly historyLimit?: number
  readonly disableEditing?: boolean
  readonly today?: string
  readonly locale?: string
  readonly className?: string
} & DataGridTextOptions

type DataGridTextOptions = {
  /** Accessible name of the grid; `Data grid` by default. */
  readonly label?: string
  /** Accessible name of the scrolling viewport; `{label} viewport` by default. */
  readonly viewportLabel?: (args: { readonly label: string }) => string
  /** Accessible name of the direction button; `Toggle direction` by default. */
  readonly toggleDirectionLabel?: string
  /** Text of the direction button; `LTR` or `RTL` by default. */
  readonly directionText?: (args: {
    readonly direction: 'ltr' | 'rtl'
  }) => string
  /** Text of the filter button; `Filter`, or `Filter ({activeCount})` by default. */
  readonly filterButtonLabel?: (args: {
    readonly activeCount: number
  }) => string
  /** Heading of the filter panel; `Filter` by default. */
  readonly filterHeadingText?: string
  /** Placeholder of a column's filter field; `Filter {column}` by default. */
  readonly filterColumnLabel?: (args: { readonly column: string }) => string
  /** Text of the sort button; `Sort` by default. */
  readonly sortButtonLabel?: string
  /** Heading of the sort panel; `Sort by` by default. */
  readonly sortHeadingText?: string
  /** Name of a row height; `Short`, `Medium`, `Tall` or `Extra tall` by default. */
  readonly rowHeightLabel?: (args: {
    readonly rowHeight: RowHeightId
  }) => string
  /** Heading of the row height panel; `Row height` by default. */
  readonly rowHeightHeadingText?: string
  /** Text of the column visibility button; `View` by default. */
  readonly viewButtonLabel?: string
  /** Heading of the column visibility panel; `Toggle columns` by default. */
  readonly toggleColumnsText?: string
  /** Accessible name of the column menu without a column; `Column actions` by default. */
  readonly columnActionsLabel?: string
  /** Accessible name of a column's menu and its trigger; `{column} column menu` by default. */
  readonly columnMenuLabel?: (args: { readonly column: string }) => string
  /** Accessible name of the search field; `Search grid` by default. */
  readonly searchLabel?: string
  /** Placeholder of the search field; `Search grid…` by default. */
  readonly searchPlaceholderText?: string
  /** Search status before a query; `Type to search` by default. */
  readonly searchHintText?: string
  /** Search status without matches; `No matches` by default. */
  readonly noMatchesText?: string
  /** Search status with matches; `{match} of {count} matches` by default. */
  readonly matchCountText?: (args: {
    readonly match: number
    readonly count: number
  }) => string
  /** Text of the previous match button; `Previous match` by default. */
  readonly previousMatchLabel?: string
  /** Text of the next match button; `Next match` by default. */
  readonly nextMatchLabel?: string
  /** Text of the close search button; `Close search` by default. */
  readonly closeSearchLabel?: string
  /** Accessible name of a cell editor; `Edit {column}` by default. */
  readonly editCellLabel?: (args: { readonly column: string }) => string
  /** Placeholder of the option filter in a multi-select editor; `Filter options…` by default. */
  readonly filterOptionsPlaceholderText?: string
  /** Shown when no option matches the option filter; `No matching options.` by default. */
  readonly noMatchingOptionsText?: string
  /** Text of the button that clears a multi-select cell; `Clear all` by default. */
  readonly clearAllLabel?: string
  /** Text of the button that closes a multi-select or file editor; `Done` by default. */
  readonly doneLabel?: string
  /** Text of the save button of an editor; `Save` by default. */
  readonly saveLabel?: string
  /** Text of the cancel button of an editor; `Cancel` by default. */
  readonly cancelLabel?: string
  /** Text of the button that removes an attached file; `Remove {name}` by default. */
  readonly removeFileLabel?: (args: { readonly name: string }) => string
  /**
   * Error of a number cell outside its bounds, from the column's
   * `numberMin` and `numberMax`; `Enter a number from {min} to {max}.` and
   * its one-sided forms by default.
   */
  readonly numberErrorText?: (args: {
    readonly min: number | undefined
    readonly max: number | undefined
  }) => string
  /** Accessible name of a checkbox cell from its 1-based row; `{column}, row {row}` by default. */
  readonly checkboxCellLabel?: (args: {
    readonly column: string
    readonly row: number
  }) => string
  /** Text of the add row button; `Add row` by default. */
  readonly addRowLabel?: string
  /** Accessible name of the row selection column; `Row selection` by default. */
  readonly rowSelectionHeaderLabel?: string
  /** Accessible name of the select all checkbox; `Select all rows` by default. */
  readonly selectAllRowsLabel?: string
  /** Accessible name of a row's checkbox from its 1-based row; `Select row {row}` by default. */
  readonly selectRowLabel?: (args: { readonly row: number }) => string
  /** Shown when no row matches; `No results.` by default. */
  readonly noResultsText?: string
  /** Accessible name of the cell context menu; `Cell actions` by default. */
  readonly cellActionsLabel?: string
  /** Status of the row selection; `{count} selected` by default. */
  readonly selectedCountText?: (args: { readonly count: number }) => string
  /** Text of the button that deletes the selected rows; `Delete selected rows` by default. */
  readonly deleteSelectedRowsLabel?: string
  /** Cell menu item that copies the selection; `Copy` by default. */
  readonly copyLabel?: string
  /** Cell menu item that cuts the selection; `Cut` by default. */
  readonly cutLabel?: string
  /** Cell menu item that pastes; `Paste` by default. */
  readonly pasteLabel?: string
  /** Cell menu item that clears the selected cells; `Clear cells` by default. */
  readonly clearCellsLabel?: string
  /** Cell menu item that deletes the row; `Delete row` by default. */
  readonly deleteRowLabel?: string
  /** Column menu item that sorts ascending; `Sort asc` by default. */
  readonly sortAscendingLabel?: string
  /** Column menu item that sorts descending; `Sort desc` by default. */
  readonly sortDescendingLabel?: string
  /** Column menu item that removes the column's sort; `Remove sort` by default. */
  readonly removeSortLabel?: string
  /** Column menu item that hides the column; `Hide column` by default. */
  readonly hideColumnLabel?: string
  /** Status when picked files exceed a limit; `Some files exceed the size or attachment limit.` by default. */
  readonly filesRejectedText?: string
  /** Texts of the calendar in a date cell's editor. */
  readonly calendarLabels?: CalendarLabels
}

/** Every text of the Data Grid, to translate them in one place. */
export type DataGridLabels = DataGridTextOptions

const rowHeightNames = {
  short: 'Short',
  medium: 'Medium',
  tall: 'Tall',
  'extra-tall': 'Extra tall',
} satisfies Readonly<Record<RowHeightId, string>>

/** The English texts the Data Grid uses when you pass none. */
export const defaultDataGridLabels = {
  ...defaultDataGridBehaviorLabels,
  label: 'Data grid',
  viewportLabel: ({ label }) => `${label} viewport`,
  toggleDirectionLabel: 'Toggle direction',
  directionText: ({ direction }) => (direction === 'ltr' ? 'LTR' : 'RTL'),
  filterButtonLabel: ({ activeCount }) =>
    activeCount === 0 ? 'Filter' : `Filter (${activeCount})`,
  filterHeadingText: 'Filter',
  filterColumnLabel: ({ column }) => `Filter ${column}`,
  sortButtonLabel: 'Sort',
  sortHeadingText: 'Sort by',
  rowHeightLabel: ({ rowHeight }) => rowHeightNames[rowHeight],
  rowHeightHeadingText: 'Row height',
  viewButtonLabel: 'View',
  toggleColumnsText: 'Toggle columns',
  columnActionsLabel: 'Column actions',
  columnMenuLabel: ({ column }) => `${column} column menu`,
  searchLabel: 'Search grid',
  searchPlaceholderText: 'Search grid…',
  searchHintText: 'Type to search',
  noMatchesText: 'No matches',
  matchCountText: ({ match, count }) => `${match} of ${count} matches`,
  previousMatchLabel: 'Previous match',
  nextMatchLabel: 'Next match',
  closeSearchLabel: 'Close search',
  editCellLabel: ({ column }) => `Edit ${column}`,
  filterOptionsPlaceholderText: 'Filter options…',
  noMatchingOptionsText: 'No matching options.',
  clearAllLabel: 'Clear all',
  doneLabel: 'Done',
  saveLabel: 'Save',
  cancelLabel: 'Cancel',
  removeFileLabel: ({ name }) => `Remove ${name}`,
  numberErrorText: defaultDataGridNumberErrorText,
  checkboxCellLabel: ({ column, row }) => `${column}, row ${row}`,
  addRowLabel: 'Add row',
  rowSelectionHeaderLabel: 'Row selection',
  selectAllRowsLabel: 'Select all rows',
  selectRowLabel: ({ row }) => `Select row ${row}`,
  noResultsText: 'No results.',
  cellActionsLabel: 'Cell actions',
  selectedCountText: ({ count }) => `${count} selected`,
  deleteSelectedRowsLabel: 'Delete selected rows',
} satisfies Required<Omit<DataGridLabels, 'calendarLabels'>>

const serializeRow = <Row, Msg, R>(
  row: Row,
  key: string,
  columns: readonly DataGridColumn<Row, Msg, R>[],
): DataGridRow => ({
  key,
  values: Object.fromEntries(
    columns.map(column => [
      column.id,
      column.variant === 'checkbox' && column.getBoolean !== undefined
        ? String(column.getBoolean(row))
        : column.variant === 'multi-select' && column.getOptions !== undefined
          ? column.getOptions(row).join(', ')
          : column.get(row),
    ]),
  ),
  files: Object.fromEntries(
    columns.flatMap(column =>
      column.getFiles === undefined
        ? []
        : [[column.id, column.getFiles(row)] as const],
    ),
  ),
})

/** Reapply serialized edits to application rows without discarding other domain fields. */
export const applyDataGridRows = <Row>(
  current: readonly Row[],
  changed: readonly DataGridRow[],
  { columns, rowKey, createRow }: DataGridConfig<Row>,
): readonly Row[] => {
  const old = new Map(current.map(row => [rowKey(row), row]))
  return changed.flatMap(snapshot => {
    const original = old.get(snapshot.key) ?? createRow?.(snapshot.key)
    if (original === undefined) return []
    let row: Row = original
    for (const column of columns) {
      const value = snapshot.values[column.id]
      const files = snapshot.files[column.id]
      if (
        column.variant === 'file' &&
        column.setFiles !== undefined &&
        files !== undefined
      ) {
        const previous = column.getFiles?.(row) ?? []
        if (
          previous.length !== files.length ||
          previous.some(
            (file, index) =>
              file.id !== files[index]?.id ||
              file.name !== files[index]?.name ||
              file.size !== files[index]?.size ||
              file.type !== files[index]?.type ||
              file.url !== files[index]?.url,
          )
        )
          row = column.setFiles(row, files)
      } else if (column.set !== undefined && value !== undefined) {
        const previous = serializeRow(row, snapshot.key, [column]).values[
          column.id
        ]
        if (previous !== value) row = column.set(row, value)
      }
    }
    return [row]
  })
}

export const dataGridClasses = {
  root: 'relative grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3 text-sm',
  toolbar: 'flex flex-wrap items-center justify-end gap-2',
  toolbarGroup: 'flex flex-wrap items-center gap-1.5',
  button:
    'inline-flex min-h-8 shrink-0 items-center justify-center gap-1 rounded-md border border-input bg-background px-2.5 text-sm font-medium leading-none hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50',
  quietButton:
    'inline-flex h-full min-h-8 w-full items-center gap-1.5 rounded-sm px-2 text-start text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50',
  input:
    'h-8 min-w-0 max-w-full rounded-md border border-input bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring',
  panel:
    'grid w-max min-w-40 max-w-[min(var(--available-width),calc(100vw-2rem))] max-h-(--available-height) justify-items-stretch gap-1 overflow-auto rounded-md border bg-popover p-2 text-sm text-popover-foreground shadow-md outline-none data-ending-style:invisible',
  panelRow: 'flex items-center justify-between gap-2',
  panelLabel: 'px-2 py-1.5 text-xs font-medium text-muted-foreground',
  columnMenu:
    'grid w-60 gap-0.5 rounded-md border bg-popover p-1 text-sm text-popover-foreground shadow-md data-ending-style:invisible',
  columnMenuItem:
    'relative flex min-h-8 w-full items-center gap-2 rounded-sm py-1.5 pe-8 ps-2 text-start text-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring',
  columnMenuSeparator: 'my-1 h-px bg-border',
  muted: 'text-muted-foreground',
  frame: 'relative min-w-0 overflow-hidden rounded-md border',
  viewport:
    'relative w-full overflow-auto focus-visible:outline-2 focus-visible:outline-ring',
  table: 'min-w-full table-fixed border-separate border-spacing-0 text-sm',
  header: 'sticky top-0 z-10 bg-muted',
  head: 'relative h-9 border-e border-b bg-muted px-2 text-start align-middle font-medium whitespace-nowrap text-foreground last:border-e-0',
  selectHead: 'w-12',
  row: 'aria-selected:bg-muted/70',
  selectCell: 'relative w-12 border-e border-b px-0 align-middle',
  cell: 'relative max-w-0 border-e border-b p-0 align-middle outline-none select-none last:border-e-0 data-range:bg-primary/10 data-current:ring-2 data-current:ring-inset data-current:ring-primary data-match:bg-accent data-match-current:bg-yellow-100 data-match-current:text-black focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
  value: 'flex min-w-0 items-center gap-1.5 overflow-hidden px-2 py-1',
  text: 'truncate',
  tag: 'shrink-0 rounded border bg-background px-1.5 py-0.5 text-xs font-medium text-foreground',
  link: 'truncate text-primary underline underline-offset-2',
  check:
    'grid size-4 shrink-0 place-items-center rounded-sm border border-input bg-background p-0 text-[10px] leading-none shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[checked=true]:border-primary aria-[checked=true]:bg-primary aria-[checked=true]:text-primary-foreground aria-[checked=mixed]:border-primary aria-[checked=mixed]:bg-primary aria-[checked=mixed]:text-primary-foreground disabled:opacity-50',
  rowCheck:
    'justify-center whitespace-nowrap tabular-nums before:absolute before:inset-0 aria-[checked=false]:text-xs aria-[checked=false]:text-transparent aria-[checked=false]:[&:not(:hover,:focus-visible)]:border-transparent aria-[checked=false]:[&:not(:hover,:focus-visible)]:bg-transparent aria-[checked=false]:[&:not(:hover,:focus-visible)]:text-muted-foreground aria-[checked=false]:[&:not(:hover,:focus-visible)]:shadow-none',
  editor:
    'absolute inset-inline-start-0 top-0 z-30 grid w-max min-w-full max-w-[min(22rem,80vw)] gap-2 overflow-auto rounded-md border border-ring bg-popover p-2 text-popover-foreground shadow-md',
  editorInput: 'min-w-0 w-full',
  editorText: 'min-h-24 w-full resize-y px-2 py-1',
  search:
    'flex flex-wrap items-center gap-2 rounded-md border bg-popover p-2 text-sm text-popover-foreground',
  status: 'min-h-8 min-w-0 self-center py-1 text-muted-foreground tabular-nums',
  pill: 'mx-auto flex w-fit max-w-full flex-wrap items-center gap-2 rounded-full border bg-popover px-2 py-1 text-sm text-popover-foreground shadow-sm',
  empty: 'h-24 text-center text-muted-foreground',
}
export type DataGridClasses = Omit<typeof dataGridClasses, 'rowCheck'> & {
  rowCheck?: string
}

const safeLink = (value: string, file = false) => {
  const href = value.trim()
  const normalized = href.replace(/[\u0000-\u0020]/g, '')
  return /^(https?:\/\/|\/|#)/i.test(normalized) ||
    (file && /^blob:https?:\/\//i.test(normalized))
    ? href
    : undefined
}

export const DataGrid = <Row, Msg, R = never>(
  h: Html.H<Msg>,
  {
    rows,
    columns,
    rowKey,
    createRow,
    label = defaultDataGridLabels.label,
    id = 'data-grid',
    direction,
    height = 420,
    defaultRowHeight,
    historyLimit,
    disableEditing,
    today,
    locale,
    className,
    toggleDirectionLabel = defaultDataGridLabels.toggleDirectionLabel,
    filterHeadingText = defaultDataGridLabels.filterHeadingText,
    sortButtonLabel = defaultDataGridLabels.sortButtonLabel,
    sortHeadingText = defaultDataGridLabels.sortHeadingText,
    rowHeightHeadingText = defaultDataGridLabels.rowHeightHeadingText,
    viewButtonLabel = defaultDataGridLabels.viewButtonLabel,
    toggleColumnsText = defaultDataGridLabels.toggleColumnsText,
    columnActionsLabel = defaultDataGridLabels.columnActionsLabel,
    searchLabel = defaultDataGridLabels.searchLabel,
    searchPlaceholderText = defaultDataGridLabels.searchPlaceholderText,
    searchHintText = defaultDataGridLabels.searchHintText,
    noMatchesText = defaultDataGridLabels.noMatchesText,
    previousMatchLabel = defaultDataGridLabels.previousMatchLabel,
    nextMatchLabel = defaultDataGridLabels.nextMatchLabel,
    closeSearchLabel = defaultDataGridLabels.closeSearchLabel,
    filterOptionsPlaceholderText = defaultDataGridLabels.filterOptionsPlaceholderText,
    noMatchingOptionsText = defaultDataGridLabels.noMatchingOptionsText,
    clearAllLabel = defaultDataGridLabels.clearAllLabel,
    doneLabel = defaultDataGridLabels.doneLabel,
    saveLabel = defaultDataGridLabels.saveLabel,
    cancelLabel = defaultDataGridLabels.cancelLabel,
    addRowLabel = defaultDataGridLabels.addRowLabel,
    rowSelectionHeaderLabel = defaultDataGridLabels.rowSelectionHeaderLabel,
    selectAllRowsLabel = defaultDataGridLabels.selectAllRowsLabel,
    noResultsText = defaultDataGridLabels.noResultsText,
    cellActionsLabel = defaultDataGridLabels.cellActionsLabel,
    deleteSelectedRowsLabel = defaultDataGridLabels.deleteSelectedRowsLabel,
    viewportLabel = defaultDataGridLabels.viewportLabel,
    directionText = defaultDataGridLabels.directionText,
    filterButtonLabel = defaultDataGridLabels.filterButtonLabel,
    filterColumnLabel = defaultDataGridLabels.filterColumnLabel,
    rowHeightLabel = defaultDataGridLabels.rowHeightLabel,
    columnMenuLabel = defaultDataGridLabels.columnMenuLabel,
    matchCountText = defaultDataGridLabels.matchCountText,
    editCellLabel = defaultDataGridLabels.editCellLabel,
    removeFileLabel = defaultDataGridLabels.removeFileLabel,
    numberErrorText = defaultDataGridLabels.numberErrorText,
    checkboxCellLabel = defaultDataGridLabels.checkboxCellLabel,
    selectRowLabel = defaultDataGridLabels.selectRowLabel,
    selectedCountText = defaultDataGridLabels.selectedCountText,
    copyLabel,
    cutLabel,
    pasteLabel,
    clearCellsLabel,
    deleteRowLabel,
    sortAscendingLabel,
    sortDescendingLabel,
    removeSortLabel,
    hideColumnLabel,
    filesRejectedText,
    calendarLabels,
    ...options
  }: DataGridProps<Row, NoInfer<Msg>, R>,
  styles: DataGridClasses = dataGridClasses,
  contextStyles: typeof menuStyles = menuStyles,
  calendarStyles: typeof calendarClasses = calendarClasses,
) => {
  const data = rows.map(row => serializeRow(row, rowKey(row), columns))
  const gridColumns = columns.map(
    ({
      id,
      header,
      variant,
      options,
      numberMin,
      numberMax,
      numberStep,
      maxFiles,
      maxFileSize,
      readOnly,
    }) => ({
      id,
      header,
      variant,
      options,
      numberMin,
      numberMax,
      numberStep,
      maxFiles,
      maxFileSize,
      readOnly,
    }),
  )
  const byId = new Map(columns.map(column => [column.id, column]))
  const displayHeight = Number.isFinite(height) ? Math.max(120, height) : 420
  const popover = (key: string, label: string, content: View.Input<Msg, R>) =>
    PopoverBehavior(h, {
      key: `${id}-${key}`,
      props: { side: 'bottom', align: 'start', sideOffset: 4 },
      view: parts =>
        h.div.children(
          parts.trigger({
            element: h.button
              .class(styles.button)
              .attr('id', h.id('data-grid-popover-trigger', `${id}-${key}`))
              .children(label),
          }),
          parts
            .portal(h.div)
            ?.children(
              parts.backdrop(h.div),
              parts
                .positioner(h.div)
                .children(
                  parts
                    .popup(h.div.class(styles.panel).attr('aria-label', label))
                    .children(content),
                ),
            ),
        ),
    })

  return DataGridBehavior(h, {
    ...options,
    key: options.key ?? id,
    props: {
      rows: data,
      columns: gridColumns,
      direction,
      height: displayHeight,
      defaultRowHeight,
      historyLimit,
      disableEditing,
      today,
      locale,
      copyLabel,
      cutLabel,
      pasteLabel,
      clearCellsLabel,
      deleteRowLabel,
      sortAscendingLabel,
      sortDescendingLabel,
      removeSortLabel,
      hideColumnLabel,
      filesRejectedText,
    },
    view: parts => {
      const { state, virtual, context } = parts
      const button = (
        label: string,
        message: typeof Message.Type,
        disabled = false,
      ) =>
        parts
          .button(h.button.class(styles.button).disabled(disabled), message)
          .children(label)
      const centerSelection = (control: View.Content<Msg>) =>
        h.div.style({ display: 'grid', placeItems: 'center' }).children(control)
      const check = (
        value: boolean | 'mixed',
        label: string,
        rowNumber?: number,
      ) =>
        h.button
          .class(
            cn(
              styles.check,
              rowNumber === undefined
                ? undefined
                : (styles.rowCheck ?? dataGridClasses.rowCheck),
            ),
          )
          .attrs({
            role: 'checkbox',
            'aria-checked':
              value === 'mixed' ? 'mixed' : value ? 'true' : 'false',
            'aria-label': label,
          })
          .children(
            value === true
              ? '✓'
              : value === 'mixed'
                ? '−'
                : rowNumber === undefined
                  ? undefined
                  : String(rowNumber),
          )
      const add = () => {
        const key = parts.nextKey
        const original = createRow?.(key)
        return original === undefined
          ? { key, values: {}, files: {} }
          : serializeRow(original, key, columns)
      }
      const activeFilters = Object.values(state.filters).filter(Boolean).length
      const selectedRows = new Set(state.selectedRows)
      const selectedVisible = parts.rows.filter(row =>
        selectedRows.has(row.key),
      ).length
      const allRows =
        parts.rows.length > 0 && selectedVisible === parts.rows.length
      const matching = new Set(
        parts.found.map(match => JSON.stringify([match.row, match.column])),
      )

      const effectiveDirection = state.directionOverride ?? direction
      const columnMenu = MenuPopup(
        h,
        parts.columnMenu,
        parts.columnMenuItems,
        {
          label:
            parts.currentColumn === undefined
              ? columnActionsLabel
              : columnMenuLabel({ column: parts.currentColumn.header }),
          className: styles.columnMenu,
          decorateItem: ({ value }) => {
            const icon = IconSvg(h, {
              icon:
                value === 'asc'
                  ? ChevronUp
                  : value === 'desc'
                    ? ChevronDown
                    : value === 'reset'
                      ? X
                      : EyeOff,
              size: 'sm',
            })
            return value === 'asc' || value === 'desc'
              ? {
                  kind: 'checkbox',
                  checked:
                    parts.columnSort !== undefined &&
                    parts.columnSort.desc === (value === 'desc'),
                  icon,
                  inset: true,
                  closeOnClick: false,
                }
              : {
                  icon,
                  separatorBefore: value === 'hide',
                  closeOnClick: false,
                }
          },
        },
        {
          ...contextStyles,
          item: `${contextStyles.item} ${styles.columnMenuItem}`,
          separator: styles.columnMenuSeparator,
        },
        true,
      )
      const toolbar = h.div
        .class(styles.toolbar)
        .attr('data-slot', 'data-grid-toolbar')
        .children(
          parts
            .button(
              h.button
                .class(styles.button)
                .attr('aria-label', toggleDirectionLabel),
              Message.DirectionToggled(),
            )
            .children(
              directionText({
                direction: effectiveDirection === 'ltr' ? 'ltr' : 'rtl',
              }),
            ),
          popover(
            'filters',
            filterButtonLabel({ activeCount: activeFilters }),
            [
              h.span.class(styles.panelLabel).children(filterHeadingText),
              ...columns.map(column =>
                h.label
                  .key(column.id)
                  .class(styles.panelRow)
                  .children(
                    h.span
                      .class('w-24 text-xs text-muted-foreground')
                      .children(column.header),
                    parts.filter(
                      h.input
                        .class(styles.input)
                        .attrs({
                          type: 'search',
                          placeholder: filterColumnLabel({
                            column: column.header,
                          }),
                        })
                        .value(state.filters[column.id] ?? ''),
                      column.id,
                    ),
                  ),
              ),
            ],
          ),
          popover('sort', sortButtonLabel, [
            h.span.class(styles.panelLabel).children(sortHeadingText),
            ...columns.map(column => {
              const entry = state.sorting.find(sort => sort.id === column.id)
              return parts
                .button(
                  h.button
                    .key(column.id)
                    .class(styles.quietButton)
                    .attr(
                      'aria-pressed',
                      entry !== undefined ? 'true' : 'false',
                    ),
                  Message.Sorted({ column: column.id, extend: false }),
                )
                .children(
                  byId.get(column.id)?.icon,
                  column.header,
                  h.span
                    .class('ms-auto text-muted-foreground')
                    .children(
                      entry === undefined ? undefined : entry.desc ? '↓' : '↑',
                    ),
                )
            }),
          ]),
          popover('height', rowHeightLabel({ rowHeight: state.rowHeight }), [
            h.span.class(styles.panelLabel).children(rowHeightHeadingText),
            ...rowHeightIds.map(value =>
              parts
                .button(
                  h.button
                    .key(value)
                    .class(styles.quietButton)
                    .attr(
                      'aria-checked',
                      state.rowHeight === value ? 'true' : 'false',
                    ),
                  Message.HeightChanged({ value }),
                )
                .children(
                  state.rowHeight === value ? '✓ ' : undefined,
                  rowHeightLabel({ rowHeight: value }),
                ),
            ),
          ]),
          popover('columns', viewButtonLabel, [
            h.span.class(styles.panelLabel).children(toggleColumnsText),
            ...columns.map(column => {
              const visible = !state.hidden.includes(column.id)
              return parts
                .button(
                  h.button
                    .key(column.id)
                    .class(styles.quietButton)
                    .attrs({
                      role: 'menuitemcheckbox',
                      'aria-checked': visible ? 'true' : 'false',
                    })
                    .disabled(visible && parts.columns.length <= 1),
                  Message.ColumnToggled({ column: column.id }),
                )
                .children(visible ? '✓ ' : undefined, column.header)
            }),
          ]),
        )
      const search = !state.searchOpen
        ? undefined
        : h.div
            .class(styles.search)
            .attr('data-slot', 'data-grid-search')
            .children(
              parts.search(
                h.input
                  .class(styles.input)
                  .attrs({
                    type: 'search',
                    'data-grid-search': '',
                    'aria-label': searchLabel,
                    placeholder: searchPlaceholderText,
                  })
                  .value(state.query),
              ),
              h.span
                .class(styles.status)
                .attr('role', 'status')
                .children(
                  parts.found.length === 0
                    ? state.query === ''
                      ? searchHintText
                      : noMatchesText
                    : matchCountText({
                        match: (state.match % parts.found.length) + 1,
                        count: parts.found.length,
                      }),
                ),
              button(
                previousMatchLabel,
                Message.MatchMoved({ delta: -1 }),
                parts.found.length === 0,
              ),
              button(
                nextMatchLabel,
                Message.MatchMoved({ delta: 1 }),
                parts.found.length === 0,
              ),
              button(closeSearchLabel, Message.SearchToggled()),
            )
      const editorFor = (row: DataGridRow, column: GridColumn) => {
        const value = state.editing?.value ?? ''
        const error = state.editing?.error
        const errorId = `${id}-editor-error`
        const file = column.variant === 'file'
        const label = editCellLabel({ column: column.header })
        if (column.variant === 'date')
          return parts
            .fitEditor(
              h.div.class(styles.editor).attrs({
                'data-slot': 'data-grid-editor',
                'data-grid-date-editor': '',
                role: 'group',
                'aria-label': label,
              }),
              true,
            )
            .children(
              calendarView(
                h,
                parts.dateCalendar,
                { ...calendarLabels, direction },
                calendarStyles,
                { locale },
              ),
            )
        const attrs = { 'data-grid-editor-input': '', 'aria-label': label }
        if (column.variant === 'select' || column.variant === 'multi-select') {
          const multiple = column.variant === 'multi-select'
          const selected = multiple
            ? value
                .split(',')
                .map(value => value.trim())
                .filter(Boolean)
            : [value]
          const query = state.editing?.optionQuery ?? ''
          const choices = (column.options ?? []).filter(option =>
            option
              .toLocaleLowerCase()
              .includes(query.toLocaleLowerCase().trim()),
          )
          const selectedIndex = choices.findIndex(option =>
            selected.includes(option),
          )
          const tabIndex = selectedIndex === -1 ? 0 : selectedIndex
          return parts
            .fitEditor(
              h.div.class(styles.editor).attrs({
                'data-slot': 'data-grid-editor',
                'data-grid-option-editor': '',
              }),
              true,
            )
            .children(
              multiple
                ? parts.optionSearch(
                    h.input
                      .class(styles.input)
                      .attrs({
                        ...attrs,
                        type: 'search',
                        placeholder: filterOptionsPlaceholderText,
                      })
                      .value(query),
                  )
                : undefined,
              h.div
                .attrs({
                  role: 'listbox',
                  'aria-label': label,
                  'aria-multiselectable': multiple ? 'true' : undefined,
                  tabindex: choices.length === 0 ? '0' : undefined,
                  'data-grid-editor-input':
                    !multiple && choices.length === 0 ? '' : undefined,
                })
                .style({ display: 'grid' })
                .children(
                  choices.map((option, index) => {
                    const checked = selected.includes(option)
                    return parts
                      .button(
                        h.button
                          .key(option)
                          .class(styles.quietButton)
                          .attrs({
                            role: 'option',
                            'aria-selected': checked ? 'true' : 'false',
                            tabindex: index === tabIndex ? '0' : '-1',
                            'data-grid-editor-input':
                              !multiple && index === tabIndex ? '' : undefined,
                          }),
                        multiple
                          ? Message.OptionToggled({ value: option })
                          : Message.ValuePicked({ value: option }),
                      )
                      .children(
                        checked
                          ? h.span.attr('aria-hidden', 'true').children('✓')
                          : undefined,
                        option,
                      )
                  }),
                  choices.length === 0
                    ? h.span
                        .class(styles.panelLabel)
                        .children(noMatchingOptionsText)
                    : undefined,
                ),
              multiple
                ? h.div
                    .class(styles.toolbarGroup)
                    .children(
                      selected.length > 0
                        ? button(
                            clearAllLabel,
                            Message.OptionToggled({ value: null }),
                          )
                        : undefined,
                      button(doneLabel, Message.Saved({ move: 'none' })),
                    )
                : undefined,
            )
        }
        const input =
          column.variant === 'long-text'
            ? parts.textarea(
                h.textarea
                  .class(cn(styles.input, styles.editorText))
                  .attrs(attrs)
                  .value(value),
              )
            : file
              ? h.div.class(styles.toolbarGroup).children(
                  h.input.class(cn(styles.input, styles.editorInput)).attrs({
                    ...attrs,
                    type: 'file',
                    multiple: column.maxFiles === 1 ? undefined : '',
                    'data-grid-file-input': '',
                  }),
                  (row.files[column.id] ?? []).map(attachment =>
                    h.div
                      .key(attachment.id)
                      .class(styles.panelRow)
                      .children(
                        h.span.class(styles.text).children(attachment.name),
                        button(
                          removeFileLabel({ name: attachment.name }),
                          Message.FileRemoved({ id: attachment.id }),
                        ),
                      ),
                  ),
                )
              : parts.input(
                  h.input
                    .class(cn(styles.input, styles.editorInput))
                    .attrs({
                      ...attrs,
                      type:
                        column.variant === 'number' || column.variant === 'url'
                          ? column.variant
                          : 'text',
                      min:
                        column.numberMin === undefined
                          ? undefined
                          : String(column.numberMin),
                      max:
                        column.numberMax === undefined
                          ? undefined
                          : String(column.numberMax),
                      step:
                        column.numberStep === undefined
                          ? undefined
                          : String(column.numberStep),
                      'data-grid-number-input':
                        column.variant === 'number' ? '' : undefined,
                      'aria-invalid': error === undefined ? undefined : 'true',
                      'aria-describedby':
                        error === undefined ? undefined : errorId,
                    })
                    .forward(element =>
                      // Leave incomplete native number drafts in the field while typing.
                      column.variant === 'number'
                        ? element.attr('value', value)
                        : element.value(value),
                    ),
                  column.variant === 'number',
                )
        return parts
          .fitEditor(
            h.div
              .class(styles.editor)
              .attrs({ 'data-slot': 'data-grid-editor' }),
          )
          .children(
            input,
            error === undefined
              ? undefined
              : h.p
                  .class('text-sm')
                  .attrs({ id: errorId, role: 'alert' })
                  .style({ color: 'var(--destructive)' })
                  .children(
                    numberErrorText({
                      min: column.numberMin,
                      max: column.numberMax,
                    }),
                  ),
            h.div
              .class(styles.toolbarGroup)
              .children(
                column.variant === 'number'
                  ? h.button
                      .class(styles.button)
                      .attrs({ type: 'button', 'data-grid-number-save': '' })
                      .children(saveLabel)
                  : button(
                      file ? doneLabel : saveLabel,
                      Message.Saved({ move: 'none' }),
                    ),
                file ? undefined : button(cancelLabel, Message.Canceled()),
              ),
          )
      }

      const cellValue = (
        row: DataGridRow,
        column: GridColumn,
        address: CellAddress,
      ) => {
        const value = row.values[column.id] ?? ''
        if (column.variant === 'checkbox')
          return parts.button(
            check(
              value === 'true',
              checkboxCellLabel({
                column: column.header,
                row: parts.rows.indexOf(row) + 1,
              }),
            )
              .disabled(column.readOnly === true || disableEditing === true)
              .attr('tabindex', '-1'),
            Message.BooleanToggled({ cell: address }),
          )
        if (column.variant === 'file')
          return (row.files[column.id] ?? []).map(file => {
            const href = safeLink(file.url, true)
            return href === undefined
              ? h.span.key(file.id).class(styles.tag).children(file.name)
              : h.a
                  .key(file.id)
                  .class(cn(styles.tag, styles.link))
                  .attrs({ href, download: file.name, tabindex: '-1' })
                  .children(file.name)
          })
        if (column.variant === 'select' || column.variant === 'multi-select') {
          const values =
            column.variant === 'select'
              ? [value]
              : value.split(',').map(option => option.trim())
          return values
            .filter(Boolean)
            .map((option, index) =>
              h.span.key(String(index)).class(styles.tag).children(option),
            )
        }
        if (column.variant === 'url') {
          const href = safeLink(value)
          if (href !== undefined)
            return h.a
              .class(styles.link)
              .attrs({
                href,
                target: '_blank',
                rel: 'noopener noreferrer',
                tabindex: '-1',
              })
              .children(value)
        }
        return h.span
          .class(styles.text)
          .attr('title', value || undefined)
          .children(value)
      }
      const gridWidth =
        48 +
        parts.columns.reduce(
          (width, column) => width + (byId.get(column.id)?.width ?? 120),
          0,
        )
      const addRowFooter = disableEditing
        ? undefined
        : parts
            .addRow(
              h.button.class(
                'sticky bottom-0 z-20 flex h-9 w-full items-center border-t bg-muted/30 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted/50 focus-visible:outline-none',
              ),
              add,
            )
            .children(
              IconSvg(h, {
                icon: Plus,
                size: 'sm',
                className: 'me-2 size-3.5',
              }),
              addRowLabel,
            )
      const frame = h.div.class(styles.frame).children(
        virtual
          .viewport(
            h.div
              .class(styles.viewport)
              .attrs({
                'data-slot': 'data-grid-viewport',
                'aria-label': viewportLabel({ label }),
              })
              .style({ height: `${displayHeight}px` }),
          )
          .children(
            virtual
              .table(
                h.table
                  .class(styles.table)
                  .style({ width: `${gridWidth}px` })
                  .attrs({
                    role: 'grid',
                    'aria-label': label,
                    'aria-multiselectable': 'true',
                    'aria-colcount': String(parts.columns.length + 1),
                  }),
              )
              .children(
                h.colgroup.children(
                  h.col.class(styles.selectHead).style({ width: '48px' }),
                  parts.columns.map(column => {
                    const width = byId.get(column.id)?.width
                    return h.col.key(column.id).style({
                      width:
                        width === undefined || !Number.isFinite(width)
                          ? '160px'
                          : `${width}px`,
                    })
                  }),
                ),
                h.thead.class(styles.header).children(
                  h.tr.attrs({ 'aria-rowindex': '1' }).children(
                    h.th
                      .class(cn(styles.head, styles.selectHead))
                      .attrs({
                        scope: 'col',
                        'aria-label': rowSelectionHeaderLabel,
                      })
                      .children(
                        centerSelection(
                          parts.button(
                            check(
                              allRows
                                ? true
                                : selectedVisible > 0
                                  ? 'mixed'
                                  : false,
                              selectAllRowsLabel,
                            ),
                            Message.RowsToggled(),
                          ),
                        ),
                      ),
                    parts.columns.map(column => {
                      const order = state.sorting.findIndex(
                        sort => sort.id === column.id,
                      )
                      const sort = state.sorting[order]
                      const definition = byId.get(column.id)
                      const compact = (definition?.width ?? 120) < 80
                      return h.th
                        .key(column.id)
                        .class(styles.head)
                        .style({ paddingInline: '0' })
                        .attrs({
                          scope: 'col',
                          'aria-sort':
                            order === 0
                              ? sort?.desc
                                ? 'descending'
                                : 'ascending'
                              : undefined,
                        })
                        .children(
                          parts.columnMenu
                            .trigger({
                              element: h.button
                                .class(styles.quietButton)
                                .style({
                                  gap: compact ? '0' : '0.25rem',
                                  paddingInline: compact
                                    ? '0.125rem'
                                    : '0.25rem',
                                })
                                .attrs({
                                  id: parts.columnTriggerId(column.id),
                                  'aria-label': columnMenuLabel({
                                    column: column.header,
                                  }),
                                  title: column.header,
                                }),
                            })
                            .children(
                              compact ? undefined : definition?.icon,
                              h.span
                                .class('min-w-0 flex-1 truncate')
                                .children(column.header),
                              IconSvg(h, {
                                icon:
                                  sort === undefined
                                    ? ChevronDown
                                    : sort.desc
                                      ? ArrowDown
                                      : ArrowUp,
                                size: '2xs',
                                className: 'shrink-0 text-muted-foreground',
                              }),
                            ),
                        )
                    }),
                  ),
                ),
                virtual.list(h.tbody).children(
                  parts.rows.length === 0
                    ? h.tr.children(
                        h.td
                          .class(styles.empty)
                          .attr('colspan', String(parts.columns.length + 1))
                          .children(noResultsText),
                      )
                    : virtual.items.map(index => {
                        const row = parts.rows[index]
                        if (row === undefined) return undefined
                        const rowSelected = selectedRows.has(row.key)
                        return virtual
                          .item({
                            index,
                            element: h.tr
                              .key(row.key)
                              .class(styles.row)
                              .attrs({
                                'aria-selected': rowSelected ? 'true' : 'false',
                                'data-row-key': row.key,
                              }),
                          })
                          .children(
                            h.td
                              .class(styles.selectCell)
                              .children(
                                centerSelection(
                                  parts.toggleRow(
                                    check(
                                      rowSelected,
                                      selectRowLabel({ row: index + 1 }),
                                      index + 1,
                                    ),
                                    row.key,
                                  ),
                                ),
                              ),
                            parts.columns.map((column, columnIndex) => {
                              const address = {
                                row: row.key,
                                column: column.id,
                              }
                              const focused =
                                parts.focus?.row === row.key &&
                                parts.focus.column === column.id
                              const editing =
                                state.editing?.cell.row === row.key &&
                                state.editing.cell.column === column.id
                              const selected = parts.selection.some(
                                ([start, stop, first, last]) =>
                                  index >= start &&
                                  index <= stop &&
                                  columnIndex >= first &&
                                  columnIndex <= last,
                              )
                              const match = matching.has(
                                JSON.stringify([row.key, column.id]),
                              )
                              return parts
                                .cell(
                                  h.td
                                    .key(column.id)
                                    .class(styles.cell)
                                    .attrs({
                                      role: 'gridcell',
                                      tabindex: focused ? '0' : '-1',
                                      'aria-selected': selected
                                        ? 'true'
                                        : 'false',
                                      'aria-readonly':
                                        disableEditing || column.readOnly
                                          ? 'true'
                                          : undefined,
                                      'data-grid-cell': '',
                                      'data-grid-row': row.key,
                                      'data-grid-column': column.id,
                                      'data-first-column':
                                        columnIndex === 0 ? '' : undefined,
                                      'data-last-column':
                                        columnIndex === parts.columns.length - 1
                                          ? ''
                                          : undefined,
                                      'data-current': focused ? '' : undefined,
                                      'data-range': selected ? '' : undefined,
                                      'data-match': match ? '' : undefined,
                                      'data-match-current':
                                        parts.searchMatch?.row === row.key &&
                                        parts.searchMatch.column === column.id
                                          ? ''
                                          : undefined,
                                    }),
                                  address,
                                )
                                .children(
                                  h.div
                                    .class(styles.value)
                                    .children(cellValue(row, column, address)),
                                  editing ? editorFor(row, column) : undefined,
                                )
                            }),
                          )
                      }),
                ),
              ),
            addRowFooter,
          ),
      )
      return parts
        .root(
          h.div.class(cn(styles.root, className)).attrs({
            id,
            dir: effectiveDirection,
            'data-slot': 'data-grid',
          }),
        )
        .children(
          toolbar,
          search,
          state.status === ''
            ? undefined
            : h.p
                .class(styles.status)
                .attr('role', 'status')
                .children(state.status),
          context.contextTrigger(h.div).children(frame),
          columnMenu,
          MenuPopup(
            h,
            context,
            parts.menuItems,
            {
              label: cellActionsLabel,
              decorateItem: item =>
                item.value === 'delete'
                  ? { tone: 'destructive', separatorBefore: true }
                  : {},
            },
            contextStyles,
          ),
          state.selectedRows.length === 0
            ? undefined
            : h.div
                .class(styles.pill)
                .attr('data-slot', 'data-grid-selection')
                .children(
                  h.span
                    .class(styles.status)
                    .attr('role', 'status')
                    .children(
                      selectedCountText({ count: state.selectedRows.length }),
                    ),
                  disableEditing
                    ? undefined
                    : button(deleteSelectedRowsLabel, Message.Deleted()),
                ),
        )
    },
  })
}
