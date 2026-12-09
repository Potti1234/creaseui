import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import { CalendarDate } from '../behaviors/calendar'
import {
  DataTableAction,
  DataTableBehavior,
  projectDataTable,
  type DataTableConfig,
  type DataTableFacet,
  type DataTableMechanicsColumn,
  type DataTableMode,
  type FilterVariant,
  type SortEntry,
} from '../behaviors/data-table'
import { PopoverBehavior } from '../behaviors/popover'
import { ChevronDown, ChevronUp, ChevronsUpDown } from '../behaviors/icon-nodes'
import { IconSvgBehavior } from '../behaviors/icon-svg'
import { TableBehavior } from '../behaviors/table'
import { calendarClasses, calendarView, type CalendarLabels } from './calendar'
import { cn } from '../lib/cn'
import { definedProps } from '../lib/defined'
export * from '../behaviors/data-table'

type Options<Msg> = Parameters<typeof DataTableBehavior<Msg>>[1]
type Choice = { readonly value: string; readonly label: string }

export type DataTableColumn<
  Row,
  Msg,
  R = never,
> = DataTableMechanicsColumn<Row> & {
  readonly cell: (row: Row) => View.Input<Msg, R>
  readonly sortable?: boolean
  readonly isHideable?: boolean
  readonly align?: 'left' | 'center' | 'right'
  readonly className?: string
  readonly filterVariant?: FilterVariant
  readonly options?: readonly Choice[]
  readonly rangeMin?: number
  readonly rangeMax?: number
  readonly rangeStep?: number
}

export type DataTableProps<Row, Msg, R = never> = Omit<
  Options<Msg>,
  'view' | 'fallback'
> &
  Omit<DataTableConfig<Row>, 'columns'> & {
    readonly rows: readonly Row[]
    readonly columns: readonly DataTableColumn<Row, Msg, R>[]
    readonly mode?: DataTableMode
    readonly rowCount?: number
    readonly id?: string
    readonly variant?: 'faceted'
    readonly enableRowSelection?: boolean
    readonly enableColumnVisibility?: boolean
    /** Accessible name of a row's checkbox; `selectRowLabel` by default. */
    readonly rowSelectionLabel?: (row: Row) => string
    readonly searchPlaceholder?: string
    readonly pageSizeOptions?: readonly number[]
    readonly toolbarContent?: View.Input<Msg, R>
    readonly actionBar?: (selection: readonly string[]) => View.Input<Msg, R>
    readonly rowMenu?: boolean
    readonly valueMenu?: Readonly<{
      key: string
      header: string
      options: readonly Choice[]
      get: (row: Row) => string
    }>
    readonly direction?: 'ltr' | 'rtl'
    readonly className?: string
  } & DataTableTextOptions

type DataTableTextOptions = {
  /** Accessible name of the table; `Data table` by default. */
  readonly ariaLabel?: string
  /** Shown when no row matches; `No results.` by default. */
  readonly emptyText?: string
  /** Placeholder of the search field; `Filter rows…` by default. */
  readonly filterPlaceholder?: string
  /** Accessible name of the search field; `Filter rows` by default. */
  readonly searchAriaLabel?: string
  /** Noun for one row in the delete confirmation; `row` by default. */
  readonly deleteItemLabel?: string
  /** Accessible name of a column's filter; `Filter {column}` by default. */
  readonly filterColumnLabel?: (args: { readonly column: string }) => string
  /** Summary of a date filter with only a start; `After {date}` by default. */
  readonly dateAfterText?: (args: { readonly date: string }) => string
  /** Summary of a date filter with only an end; `Before {date}` by default. */
  readonly dateBeforeText?: (args: { readonly date: string }) => string
  /** Label of the lower bound of a range filter; `Minimum` by default. */
  readonly minimumLabel?: string
  /** Label of the upper bound of a range filter; `Maximum` by default. */
  readonly maximumLabel?: string
  /**
   * Accessible name of a range slider thumb; `{minimumLabel} {column}` or
   * `{maximumLabel} {column}` by default.
   */
  readonly rangeThumbLabel?: (args: {
    readonly endpoint: 'min' | 'max'
    readonly column: string
  }) => string
  /** Label of the start of a date filter; `From` by default. */
  readonly fromLabel?: string
  /** Label of the end of a date filter; `To` by default. */
  readonly toLabel?: string
  /** Text of the button that clears one filter; `Clear` by default. */
  readonly clearLabel?: string
  /** Text of the button that clears all filters; `Clear filters` by default. */
  readonly clearFiltersLabel?: string
  /** Text of the sort button; `Sort` by default. */
  readonly sortLabel?: string
  /** Accessible name and heading of the sort panel; `Sort columns` by default. */
  readonly sortColumnsLabel?: string
  /** Accessible name of a sort level's column, from its 1-based position; `Sort column {position}` by default. */
  readonly sortColumnLabel?: (args: { readonly position: number }) => string
  /** Accessible name of a sort level's direction; `Sort direction {position}` by default. */
  readonly sortDirectionLabel?: (args: { readonly position: number }) => string
  /** Option for ascending order; `Ascending` by default. */
  readonly ascendingLabel?: string
  /** Option for descending order; `Descending` by default. */
  readonly descendingLabel?: string
  /** Text of the button that moves a sort level up; `Move up` by default. */
  readonly moveUpLabel?: string
  /** Text of the button that moves a sort level down; `Move down` by default. */
  readonly moveDownLabel?: string
  /** Text of the button that removes a sort level; `Remove sort` by default. */
  readonly removeSortLabel?: string
  /** Accessible name and first option of the add sort field; `Add sort column` by default. */
  readonly addSortColumnLabel?: string
  /** Text of the button that removes all sort levels; `Reset sort` by default. */
  readonly resetSortLabel?: string
  /** Accessible name of the column visibility button and panel; `Show and hide columns` by default. */
  readonly columnVisibilityLabel?: string
  /** Text of the column visibility button in the faceted variant; `View` by default. */
  readonly viewLabel?: string
  /** Text of the column visibility button and heading of its panel; `Columns` by default. */
  readonly columnsLabel?: string
  /** Accessible name of the row selection column; `Select rows` by default. */
  readonly selectRowsLabel?: string
  /** Accessible name of the select all checkbox; `Select all rows` by default. */
  readonly selectAllRowsLabel?: string
  /** Accessible name of a row's checkbox from its 1-based row; `Select row {row}` by default. */
  readonly selectRowLabel?: (args: { readonly row: number }) => string
  /** Accessible name of a column's sort button; `Sort by {column}` by default. */
  readonly sortByLabel?: (args: { readonly column: string }) => string
  /** Accessible name of the row actions column; `Actions` by default. */
  readonly actionsLabel?: string
  /** Accessible name of a row's actions menu from its 1-based row; `Actions for row {row}` by default. */
  readonly rowActionsLabel?: (args: { readonly row: number }) => string
  /** Row action that edits the row; `Edit` by default. */
  readonly editLabel?: string
  /** Text of the delete actions and the confirm button; `Delete` by default. */
  readonly deleteLabel?: string
  /** Status of the row selection in the faceted variant; `{count} selected` by default. */
  readonly selectedCountText?: (args: { readonly count: number }) => string
  /** Text of the export button; `Export CSV` by default. */
  readonly exportCsvLabel?: string
  /** Text of the button that clears the selection; `Clear selection` by default. */
  readonly clearSelectionLabel?: string
  /** Footer status with row selection; `{selected} of {total} rows selected.` by default. */
  readonly selectedRowsText?: (args: {
    readonly selected: number
    readonly total: number
  }) => string
  /** Footer status without row selection; `{count} rows` by default. */
  readonly rowCountText?: (args: { readonly count: number }) => string
  /** Label of the page size field; `Rows per page` by default. */
  readonly rowsPerPageLabel?: string
  /** Position in the pages, 1-based; `Page {page} of {pageCount}` by default. */
  readonly pageText?: (args: {
    readonly page: number
    readonly pageCount: number
  }) => string
  /** Text of the first page button; `First page` by default. */
  readonly firstPageLabel?: string
  /** Text of the previous page button; `Previous` by default. */
  readonly previousPageLabel?: string
  /** Text of the next page button; `Next` by default. */
  readonly nextPageLabel?: string
  /** Text of the last page button; `Last page` by default. */
  readonly lastPageLabel?: string
  /**
   * Title of the delete confirmation for `count` rows; `Delete this
   * {deleteItemLabel}?` for one row and `Delete {count} selected rows?` for
   * more by default.
   */
  readonly deleteTitleText?: (args: { readonly count: number }) => string
  /** Description of the delete confirmation; `This action cannot be undone.` by default. */
  readonly deleteDescriptionText?: string
  /** Text of the button that keeps the rows; `Cancel` by default. */
  readonly cancelLabel?: string
  /** Texts of the calendar in a date filter. */
  readonly calendarLabels?: CalendarLabels
}

/** Every text of the Data Table, to translate them in one place. */
export type DataTableLabels = DataTableTextOptions

/** The English texts the Data Table uses when you pass none. */
export const defaultDataTableLabels = {
  ariaLabel: 'Data table',
  emptyText: 'No results.',
  filterPlaceholder: 'Filter rows…',
  searchAriaLabel: 'Filter rows',
  deleteItemLabel: 'row',
  filterColumnLabel: ({ column }) => `Filter ${column}`,
  dateAfterText: ({ date }) => `After ${date}`,
  dateBeforeText: ({ date }) => `Before ${date}`,
  minimumLabel: 'Minimum',
  maximumLabel: 'Maximum',
  rangeThumbLabel: ({ endpoint, column }) =>
    `${endpoint === 'min' ? 'Minimum' : 'Maximum'} ${column}`,
  fromLabel: 'From',
  toLabel: 'To',
  clearLabel: 'Clear',
  clearFiltersLabel: 'Clear filters',
  sortLabel: 'Sort',
  sortColumnsLabel: 'Sort columns',
  sortColumnLabel: ({ position }) => `Sort column ${position}`,
  sortDirectionLabel: ({ position }) => `Sort direction ${position}`,
  ascendingLabel: 'Ascending',
  descendingLabel: 'Descending',
  moveUpLabel: 'Move up',
  moveDownLabel: 'Move down',
  removeSortLabel: 'Remove sort',
  addSortColumnLabel: 'Add sort column',
  resetSortLabel: 'Reset sort',
  columnVisibilityLabel: 'Show and hide columns',
  viewLabel: 'View',
  columnsLabel: 'Columns',
  selectRowsLabel: 'Select rows',
  selectAllRowsLabel: 'Select all rows',
  selectRowLabel: ({ row }) => `Select row ${row}`,
  sortByLabel: ({ column }) => `Sort by ${column}`,
  actionsLabel: 'Actions',
  rowActionsLabel: ({ row }) => `Actions for row ${row}`,
  editLabel: 'Edit',
  deleteLabel: 'Delete',
  selectedCountText: ({ count }) => `${count} selected`,
  exportCsvLabel: 'Export CSV',
  clearSelectionLabel: 'Clear selection',
  selectedRowsText: ({ selected, total }) =>
    `${selected} of ${total} rows selected.`,
  rowCountText: ({ count }) => `${count} rows`,
  rowsPerPageLabel: 'Rows per page',
  pageText: ({ page, pageCount }) => `Page ${page} of ${pageCount}`,
  firstPageLabel: 'First page',
  previousPageLabel: 'Previous',
  nextPageLabel: 'Next',
  lastPageLabel: 'Last page',
  deleteTitleText: ({ count }) =>
    count === 1 ? 'Delete this row?' : `Delete ${count} selected rows?`,
  deleteDescriptionText: 'This action cannot be undone.',
  cancelLabel: 'Cancel',
} satisfies Required<Omit<DataTableLabels, 'calendarLabels'>>

export const dataTableClasses = {
  root: 'grid min-w-0 gap-4 text-sm',
  toolbar: 'flex flex-wrap items-center gap-2',
  input:
    'h-10 min-w-0 rounded-md border border-input bg-background px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring',
  search: 'w-full max-w-56',
  button:
    'inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-input bg-background px-3 text-sm font-medium leading-none hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50',
  quietButton:
    'inline-flex min-h-8 items-center gap-1.5 rounded-md px-2 text-start font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50',
  danger: 'text-destructive',
  checkbox:
    'grid size-4 shrink-0 place-items-center rounded-sm border border-input bg-background p-0 text-[10px] leading-none shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 aria-[checked=true]:border-primary aria-[checked=true]:bg-primary aria-[checked=true]:text-primary-foreground aria-[checked=mixed]:border-primary aria-[checked=mixed]:bg-primary aria-[checked=mixed]:text-primary-foreground',
  frame: 'min-w-0 overflow-hidden rounded-md border [&>div]:overflow-x-auto',
  tableContainer: 'relative w-full overflow-x-auto',
  table: 'w-full border-collapse caption-bottom text-sm',
  header: 'border-b',
  row: 'border-b last:border-b-0 hover:bg-muted/50 aria-selected:bg-muted',
  head: 'h-10 px-2.5 text-start align-middle font-medium whitespace-nowrap text-foreground',
  cell: 'p-3 align-middle whitespace-nowrap',
  empty: 'h-24 text-center text-muted-foreground',
  footer: 'flex flex-wrap items-center justify-between gap-3',
  controls: 'flex flex-wrap items-center gap-2',
  muted: 'text-muted-foreground',
  count: 'text-muted-foreground tabular-nums',
  option:
    'inline-flex min-h-8 items-center gap-2 rounded-sm px-2 text-start hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring',
  panel:
    'grid w-max min-w-36 max-w-[min(var(--available-width),calc(100vw-2rem))] max-h-(--available-height) justify-items-stretch gap-1 overflow-auto rounded-md border bg-popover p-1 text-sm text-popover-foreground shadow-md outline-none data-ending-style:invisible',
  panelLabel: 'px-2 py-1.5 text-xs font-medium text-muted-foreground',
  rowActions: 'text-end',
  filterField: 'grid gap-1 px-2 py-1.5 text-xs',
  divider: 'my-1 h-px w-full bg-border',
  alertBackdrop: 'fixed inset-0 bg-black/50 data-ending-style:invisible',
  alertViewport: 'fixed inset-0 grid place-items-center overflow-y-auto p-4',
  alert:
    'relative grid w-full max-w-lg gap-4 rounded-lg border bg-background p-6 text-foreground shadow-lg outline-none data-ending-style:invisible',
  alertTitle: 'text-lg font-semibold',
  alertActions: 'flex flex-wrap justify-end gap-2',
}
export type DataTableClasses = typeof dataTableClasses

const isDate = Schema.is(CalendarDate)
const numberBounds = <Row, Msg, R>(
  column: DataTableColumn<Row, Msg, R>,
  rows: readonly Row[],
) => {
  const supplied =
    column.rangeMin !== undefined || column.rangeMax !== undefined
  let observedMin = Infinity
  let observedMax = -Infinity
  if (!supplied && column.getNumber !== undefined) {
    for (const row of rows) {
      const value = column.getNumber(row)
      if (!Number.isFinite(value)) continue
      observedMin = Math.min(value, observedMin)
      observedMax = Math.max(value, observedMax)
    }
  }
  const left =
    column.rangeMin ?? (Number.isFinite(observedMin) ? observedMin : 0)
  const right =
    column.rangeMax ?? (Number.isFinite(observedMax) ? observedMax : 100)
  const min = Number.isFinite(left) ? left : 0
  const max = Number.isFinite(right) && right >= min ? right : min
  const step = column.rangeStep ?? 1
  return { min, max, step: Number.isFinite(step) && step > 0 ? step : 1 }
}

const initialDateMonth = <Row, Msg, R>(
  column: DataTableColumn<Row, Msg, R>,
  rows: readonly Row[],
) => {
  const read = column.getDate
  if (read === undefined) return
  for (const row of rows) {
    const date = new Date(read(row))
    if (Number.isNaN(date.getTime())) continue
    const iso = date.toISOString().slice(0, 10)
    if (isDate(iso)) return iso
  }
  return undefined
}

export const DataTable = <Row, Msg, R = never>(
  h: Html.H<Msg>,
  {
    rows,
    columns,
    rowKey,
    filterText,
    searchColumnKey,
    isRowSelectable,
    mode = 'client',
    rowCount,
    id = 'data-table',
    variant,
    enableRowSelection = false,
    enableColumnVisibility = false,
    rowSelectionLabel,
    pageSizeOptions = [10, 20, 30, 40, 50],
    toolbarContent,
    actionBar,
    rowMenu = variant === 'faceted',
    valueMenu,
    direction,
    className,
    ariaLabel = defaultDataTableLabels.ariaLabel,
    emptyText = defaultDataTableLabels.emptyText,
    filterPlaceholder = defaultDataTableLabels.filterPlaceholder,
    searchAriaLabel = defaultDataTableLabels.searchAriaLabel,
    deleteItemLabel = defaultDataTableLabels.deleteItemLabel,
    filterColumnLabel = defaultDataTableLabels.filterColumnLabel,
    dateAfterText = defaultDataTableLabels.dateAfterText,
    dateBeforeText = defaultDataTableLabels.dateBeforeText,
    minimumLabel = defaultDataTableLabels.minimumLabel,
    maximumLabel = defaultDataTableLabels.maximumLabel,
    fromLabel = defaultDataTableLabels.fromLabel,
    toLabel = defaultDataTableLabels.toLabel,
    clearLabel = defaultDataTableLabels.clearLabel,
    clearFiltersLabel = defaultDataTableLabels.clearFiltersLabel,
    sortLabel = defaultDataTableLabels.sortLabel,
    sortColumnsLabel = defaultDataTableLabels.sortColumnsLabel,
    sortColumnLabel = defaultDataTableLabels.sortColumnLabel,
    sortDirectionLabel = defaultDataTableLabels.sortDirectionLabel,
    ascendingLabel = defaultDataTableLabels.ascendingLabel,
    descendingLabel = defaultDataTableLabels.descendingLabel,
    moveUpLabel = defaultDataTableLabels.moveUpLabel,
    moveDownLabel = defaultDataTableLabels.moveDownLabel,
    removeSortLabel = defaultDataTableLabels.removeSortLabel,
    addSortColumnLabel = defaultDataTableLabels.addSortColumnLabel,
    resetSortLabel = defaultDataTableLabels.resetSortLabel,
    columnVisibilityLabel = defaultDataTableLabels.columnVisibilityLabel,
    viewLabel = defaultDataTableLabels.viewLabel,
    columnsLabel = defaultDataTableLabels.columnsLabel,
    selectRowsLabel = defaultDataTableLabels.selectRowsLabel,
    selectAllRowsLabel = defaultDataTableLabels.selectAllRowsLabel,
    selectRowLabel = defaultDataTableLabels.selectRowLabel,
    sortByLabel = defaultDataTableLabels.sortByLabel,
    actionsLabel = defaultDataTableLabels.actionsLabel,
    rowActionsLabel = defaultDataTableLabels.rowActionsLabel,
    editLabel = defaultDataTableLabels.editLabel,
    deleteLabel = defaultDataTableLabels.deleteLabel,
    selectedCountText = defaultDataTableLabels.selectedCountText,
    exportCsvLabel = defaultDataTableLabels.exportCsvLabel,
    clearSelectionLabel = defaultDataTableLabels.clearSelectionLabel,
    selectedRowsText = defaultDataTableLabels.selectedRowsText,
    rowCountText = defaultDataTableLabels.rowCountText,
    rowsPerPageLabel = defaultDataTableLabels.rowsPerPageLabel,
    pageText = defaultDataTableLabels.pageText,
    firstPageLabel = defaultDataTableLabels.firstPageLabel,
    previousPageLabel = defaultDataTableLabels.previousPageLabel,
    nextPageLabel = defaultDataTableLabels.nextPageLabel,
    lastPageLabel = defaultDataTableLabels.lastPageLabel,
    deleteDescriptionText = defaultDataTableLabels.deleteDescriptionText,
    cancelLabel = defaultDataTableLabels.cancelLabel,
    searchPlaceholder = filterPlaceholder,
    rangeThumbLabel = ({ endpoint, column }) =>
      `${endpoint === 'min' ? minimumLabel : maximumLabel} ${column}`,
    deleteTitleText = ({ count }) =>
      count === 1
        ? `Delete this ${deleteItemLabel}?`
        : `Delete ${count} selected rows?`,
    calendarLabels,
    ...options
  }: DataTableProps<Row, NoInfer<Msg>, R>,
  styles: DataTableClasses = dataTableClasses,
  calendarStyles: typeof calendarClasses = calendarClasses,
) => {
  const config: DataTableConfig<Row> = {
    columns,
    rowKey,
    ...definedProps({ filterText, searchColumnKey, isRowSelectable }),
  }
  const faceted = variant === 'faceted'
  const facetTrigger = (column: string) => `${id}-facet-${column}`
  const calendarAndRangeFacets = faceted
    ? columns.flatMap<DataTableFacet>(column => {
        const shared = {
          column: column.key,
          triggerId: facetTrigger(column.key),
        }
        if (column.filterVariant === 'range')
          return [{ _tag: 'Numeric', ...shared, ...numberBounds(column, rows) }]
        if (column.filterVariant === 'date')
          return [
            {
              _tag: 'Date',
              ...shared,
              initialMonth: initialDateMonth(column, rows),
            },
          ]
        return []
      })
    : []
  const sortable = (column: DataTableColumn<Row, Msg, R>) =>
    column.sortable ??
    (column.sortValue !== undefined || (faceted && column.get !== undefined))
  const displaySearch = filterText !== undefined || faceted
  const popover = (
    key: string,
    label: string,
    title: string,
    content: View.Input<Msg, R>,
    triggerClass?: string,
  ) =>
    PopoverBehavior(h, {
      key: `${id}-${key}`,
      props: { side: 'bottom', align: 'start', sideOffset: 4 },
      view: parts =>
        h.div.class(key === 'columns' ? 'ms-auto' : triggerClass).children(
          parts.trigger({
            element: h.button
              .class(
                cn(
                  styles.button,
                  triggerClass ?? (key === 'columns' ? 'ms-auto' : undefined),
                ),
              )
              .attrs({
                id: h.id('data-table-popover-trigger', `${id}-${key}`),
                'aria-label': label,
              })
              .children(title),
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
  const choice = (value: string, label: string, selected = false) =>
    h.option
      .key(value)
      .attrs({ value, selected: selected ? '' : undefined })
      .children(label)
  const check = (checked: boolean | 'mixed', label: string, disabled = false) =>
    h.button
      .class(styles.checkbox)
      .attrs({
        role: 'checkbox',
        'aria-checked':
          checked === 'mixed' ? 'mixed' : checked ? 'true' : 'false',
        'aria-label': label,
      })
      .disabled(disabled)
      .children(checked === true ? '✓' : checked === 'mixed' ? '−' : undefined)

  return DataTableBehavior(h, {
    ...options,
    key: options.key ?? id,
    props: { ...options.props, facets: calendarAndRangeFacets },
    view: parts => {
      const state = parts.state
      const projection = projectDataTable({
        rows,
        config,
        state,
        mode,
        ...definedProps({ rowCount }),
      })
      const hidden = new Set(state.hiddenColumnKeys)
      const visible = columns.filter(
        column => !hidden.has(column.key) || column.isHideable === false,
      )
      const selected = new Set(state.selectedRowKeys)
      const allOnPage =
        projection.selectableRowKeys.length > 0 &&
        projection.selectedVisibleCount === projection.selectableRowKeys.length
      const shownCols =
        visible.length + Number(enableRowSelection) + Number(rowMenu)
      const sortChange = (index: number, next: SortEntry) =>
        state.sorting.map((entry, current) =>
          index === current ? next : entry,
        )
      const sortMove = (index: number, delta: number) => {
        const sorting = [...state.sorting]
        const [entry] = sorting.splice(index, 1)
        if (entry !== undefined) sorting.splice(index + delta, 0, entry)
        return DataTableAction.SortingSet({ value: sorting })
      }
      const button = (
        label: string,
        action: DataTableAction,
        disabled = false,
      ) =>
        parts
          .button(h.button.class(styles.button).disabled(disabled), action)
          .children(label)
      const pageButton = (
        label: string,
        action: DataTableAction,
        disabled = false,
      ) =>
        parts
          .button(
            h.button
              .class(styles.button)
              .style({
                minHeight: '2rem',
                height: '2rem',
                paddingInline: '0.625rem',
              })
              .disabled(disabled),
            action,
          )
          .children(label)
      const valueChoice = (keys: readonly string[], current = '') =>
        valueMenu === undefined
          ? undefined
          : parts
              .applyValue(
                h.select
                  .class(styles.input)
                  .attr('aria-label', valueMenu.header),
                keys,
                valueMenu.key,
              )
              .value(current)
              .children(
                choice('', valueMenu.header),
                valueMenu.options.map(option =>
                  choice(option.value, option.label, option.value === current),
                ),
              )

      const facets = faceted
        ? columns.flatMap<View.Content<Msg, R>>(column => {
            if (column.filterVariant === undefined) return []
            const { key, header } = column
            if (column.filterVariant === 'options') {
              const selected = state.optionFilters[key] ?? []
              return [
                popover(
                  `filter-${key}`,
                  filterColumnLabel({ column: header }),
                  selected.length === 0
                    ? `+ ${header}`
                    : `${header} (${selected.length})`,
                  [
                    h.span
                      .class(styles.panelLabel)
                      .children(filterColumnLabel({ column: header })),
                    (column.options ?? []).map(option =>
                      parts
                        .button(
                          h.button
                            .key(option.value)
                            .class(styles.option)
                            .attrs({
                              'aria-pressed': selected.includes(option.value)
                                ? 'true'
                                : 'false',
                            }),
                          DataTableAction.FilterOptionToggled({
                            column: key,
                            value: option.value,
                          }),
                        )
                        .children(
                          selected.includes(option.value) ? '✓ ' : undefined,
                          option.label,
                        ),
                    ),
                  ].flat(),
                ),
              ]
            }
            const range = state.rangeFilters[key]
            const dates = state.dateFilters[key]
            const summary =
              column.filterVariant === 'range'
                ? range?.min != null && range.max != null
                  ? `${range.min} – ${range.max}`
                  : range?.min != null
                    ? `≥ ${range.min}`
                    : range?.max != null
                      ? `≤ ${range.max}`
                      : undefined
                : dates?.from && dates.to
                  ? `${dates.from} – ${dates.to}`
                  : dates?.from
                    ? dateAfterText({ date: dates.from })
                    : dates?.to
                      ? dateBeforeText({ date: dates.to })
                      : undefined
            return [
              parts.facetPopover.trigger({
                element: h.button
                  .key(key)
                  .class(styles.button)
                  .attrs({
                    id: facetTrigger(key),
                    'aria-label': filterColumnLabel({ column: header }),
                  })
                  .children(
                    summary === undefined
                      ? `+ ${header}`
                      : `${header} · ${summary}`,
                  ),
              }),
            ]
          })
        : []
      const facet = parts.facet
      const facetColumn =
        facet === undefined
          ? undefined
          : columns.find(column => column.key === facet.column)
      const facetLabel = filterColumnLabel({
        column: facetColumn?.header ?? facet?.column ?? '',
      })
      const facetPanel =
        facet === undefined
          ? undefined
          : parts.facetPopover.portal(h.div)?.children(
              parts.facetPopover.backdrop(h.div),
              parts.facetPopover.positioner(h.div).children(
                parts.facetPopover
                  .popup(
                    h.div
                      .class(styles.panel)
                      .attr('aria-label', facetLabel)
                      .attrs({
                        dir: direction,
                        'data-slot': 'data-table-facet-panel',
                      }),
                  )
                  .children(
                    h.span.class(styles.panelLabel).children(facetLabel),
                    facet._tag === 'Numeric'
                      ? (() => {
                          const range = state.rangeFilters[facet.column]
                          const slider = parts.facetSlider
                          return [
                            h.div
                              .style({
                                display: 'grid',
                                gridTemplateColumns:
                                  'repeat(2, minmax(0, 1fr))',
                                width: 'min(14rem, 75vw)',
                              })
                              .children(
                                (['min', 'max'] as const).map(endpoint =>
                                  h.label
                                    .key(endpoint)
                                    .class(styles.filterField)
                                    .children(
                                      endpoint === 'min'
                                        ? minimumLabel
                                        : maximumLabel,
                                      parts.range(
                                        h.input
                                          .class(styles.input)
                                          .style({ width: '100%' })
                                          .attrs({
                                            type: 'number',
                                            min: String(facet.min),
                                            max: String(facet.max),
                                            step: String(facet.step),
                                            placeholder: String(
                                              facet[endpoint],
                                            ),
                                          })
                                          .value(
                                            String(range?.[endpoint] ?? ''),
                                          ),
                                        facet.column,
                                        endpoint,
                                      ),
                                    ),
                                ),
                              ),
                            slider
                              .root(
                                h.div
                                  .attr('aria-label', facetLabel)
                                  .style({ paddingInline: '0.75rem' }),
                              )
                              .children(
                                slider
                                  .control(
                                    h.div.style({
                                      position: 'relative',
                                      height: '2rem',
                                      minWidth: '10rem',
                                      display: 'flex',
                                      alignItems: 'center',
                                      touchAction: 'none',
                                    }),
                                  )
                                  .children(
                                    slider
                                      .track(
                                        h.div.style({
                                          position: 'relative',
                                          width: '100%',
                                          height: '0.375rem',
                                          borderRadius: '1rem',
                                          background: 'var(--muted)',
                                        }),
                                      )
                                      .children(
                                        slider.indicator(
                                          h.div.style({
                                            position: 'absolute',
                                            insetBlock: '0',
                                            left: 'var(--slider-indicator-start)',
                                            width:
                                              'var(--slider-indicator-size)',
                                            background: 'var(--primary)',
                                            borderRadius: '1rem',
                                          }),
                                        ),
                                      ),
                                    slider.values.map((_, index) =>
                                      slider.thumb({
                                        index,
                                        element: h.div
                                          .key(String(index))
                                          .style({
                                            position: 'absolute',
                                            top: '50%',
                                            left: 'var(--slider-thumb-position)',
                                            translate: '-50% -50%',
                                            width: '1rem',
                                            height: '1rem',
                                            borderRadius: '50%',
                                            border: '1px solid var(--primary)',
                                            background: 'var(--background)',
                                            boxShadow:
                                              slider.activeThumbIndex === index
                                                ? '0 0 0 3px color-mix(in oklab, var(--ring) 50%, transparent)'
                                                : undefined,
                                          }),
                                        input: h.input.attr(
                                          'aria-label',
                                          rangeThumbLabel({
                                            endpoint:
                                              index === 0 ? 'min' : 'max',
                                            column:
                                              facetColumn?.header ??
                                              facet.column,
                                          }),
                                        ),
                                      }),
                                    ),
                                  ),
                              ),
                            range?.min != null || range?.max != null
                              ? button(
                                  clearLabel,
                                  DataTableAction.RangeSet({
                                    column: facet.column,
                                    min: null,
                                    max: null,
                                  }),
                                )
                              : undefined,
                          ]
                        })()
                      : (() => {
                          const dates = state.dateFilters[facet.column]
                          return [
                            calendarView(
                              h,
                              parts.facetCalendar,
                              { ...calendarLabels, direction },
                              calendarStyles,
                              { locale: options.props?.locale },
                            ),
                            ...(['from', 'to'] as const).map(endpoint =>
                              h.label
                                .key(endpoint)
                                .class(styles.filterField)
                                .children(
                                  endpoint === 'from' ? fromLabel : toLabel,
                                  parts.date(
                                    h.input
                                      .class(styles.input)
                                      .attr('type', 'date')
                                      .value(dates?.[endpoint] ?? ''),
                                    facet.column,
                                    endpoint,
                                  ),
                                ),
                            ),
                            dates?.from || dates?.to
                              ? button(
                                  clearLabel,
                                  DataTableAction.DateSet({
                                    column: facet.column,
                                    from: '',
                                    to: '',
                                  }),
                                )
                              : undefined,
                          ]
                        })(),
                  ),
              ),
            )
      const toolbar =
        displaySearch ||
        faceted ||
        toolbarContent !== undefined ||
        enableColumnVisibility
          ? h.div
              .class(styles.toolbar)
              .attr('data-slot', 'data-table-toolbar')
              .children(
                displaySearch
                  ? parts.filter(
                      h.input
                        .class(cn(styles.input, styles.search))
                        .attrs({
                          type: 'search',
                          placeholder: searchPlaceholder,
                          'aria-label': searchAriaLabel,
                        })
                        .value(state.filter),
                    )
                  : undefined,
                facets,
                facetPanel,
                projection.filterCount > 0
                  ? button(clearFiltersLabel, DataTableAction.ClearedFilters())
                  : undefined,
                toolbarContent,
                faceted
                  ? popover('sort', sortColumnsLabel, sortLabel, [
                      h.span
                        .class(styles.panelLabel)
                        .children(sortColumnsLabel),
                      ...state.sorting.map((entry, index) =>
                        h.div
                          .key(entry.id)
                          .class(styles.controls)
                          .children(
                            parts
                              .choose(
                                h.select
                                  .class(styles.input)
                                  .attr(
                                    'aria-label',
                                    sortColumnLabel({ position: index + 1 }),
                                  ),
                                value =>
                                  value === ''
                                    ? undefined
                                    : DataTableAction.SortingSet({
                                        value: sortChange(index, {
                                          ...entry,
                                          id: value,
                                        }),
                                      }),
                              )
                              .value(entry.id)
                              .children(
                                columns
                                  .filter(
                                    column =>
                                      sortable(column) &&
                                      (column.key === entry.id ||
                                        !state.sorting.some(
                                          other => other.id === column.key,
                                        )),
                                  )
                                  .map(column =>
                                    choice(
                                      column.key,
                                      column.header,
                                      column.key === entry.id,
                                    ),
                                  ),
                              ),
                            parts
                              .choose(
                                h.select
                                  .class(styles.input)
                                  .attr(
                                    'aria-label',
                                    sortDirectionLabel({ position: index + 1 }),
                                  ),
                                value =>
                                  DataTableAction.SortingSet({
                                    value: sortChange(index, {
                                      ...entry,
                                      desc: value === 'desc',
                                    }),
                                  }),
                              )
                              .value(entry.desc ? 'desc' : 'asc')
                              .children(
                                choice('asc', ascendingLabel),
                                choice('desc', descendingLabel),
                              ),
                            button(
                              moveUpLabel,
                              sortMove(index, -1),
                              index === 0,
                            ),
                            button(
                              moveDownLabel,
                              sortMove(index, 1),
                              index === state.sorting.length - 1,
                            ),
                            button(
                              removeSortLabel,
                              DataTableAction.SortingSet({
                                value: state.sorting.filter(
                                  sort => sort.id !== entry.id,
                                ),
                              }),
                            ),
                          ),
                      ),
                      parts
                        .choose(
                          h.select
                            .class(styles.input)
                            .attr('aria-label', addSortColumnLabel),
                          value =>
                            value === ''
                              ? undefined
                              : DataTableAction.SortingSet({
                                  value: [
                                    ...state.sorting,
                                    { id: value, desc: false },
                                  ],
                                }),
                        )
                        .value('')
                        .children(
                          choice('', addSortColumnLabel, true),
                          columns
                            .filter(
                              column =>
                                sortable(column) &&
                                !state.sorting.some(
                                  entry => entry.id === column.key,
                                ),
                            )
                            .map(column => choice(column.key, column.header)),
                        ),
                      state.sorting.length > 0
                        ? button(
                            resetSortLabel,
                            DataTableAction.SortingSet({ value: [] }),
                          )
                        : undefined,
                    ])
                  : undefined,
                enableColumnVisibility
                  ? popover(
                      'columns',
                      columnVisibilityLabel,
                      faceted ? viewLabel : columnsLabel,
                      [
                        h.span.class(styles.panelLabel).children(columnsLabel),
                        ...columns
                          .filter(column => column.isHideable !== false)
                          .map(column =>
                            parts
                              .button(
                                h.button
                                  .key(column.key)
                                  .class(styles.option)
                                  .attrs({
                                    'aria-pressed': !hidden.has(column.key)
                                      ? 'true'
                                      : 'false',
                                  })
                                  .disabled(
                                    !hidden.has(column.key) &&
                                      visible.length <= 1,
                                  ),
                                DataTableAction.ColumnToggled({
                                  key: column.key,
                                }),
                              )
                              .children(
                                hidden.has(column.key) ? undefined : '✓ ',
                                column.header,
                              ),
                          ),
                      ],
                    )
                  : undefined,
              )
          : undefined

      const table = h.div.class(styles.frame).children(
        TableBehavior(
          h,
          {
            ariaLabel,
            className: styles.table,
            children: () => [
              h.thead.class(styles.header).children(
                h.tr.children(
                  enableRowSelection
                    ? h.th
                        .class(styles.head)
                        .attrs({ scope: 'col', 'aria-label': selectRowsLabel })
                        .children(
                          parts.button(
                            check(
                              allOnPage
                                ? true
                                : projection.selectedVisibleCount > 0
                                  ? 'mixed'
                                  : false,
                              selectAllRowsLabel,
                              projection.selectableRowKeys.length === 0,
                            ),
                            DataTableAction.SelectedPage({
                              keys: projection.selectableRowKeys,
                            }),
                          ),
                        )
                    : undefined,
                  visible.map(column => {
                    const index = state.sorting.findIndex(
                      entry => entry.id === column.key,
                    )
                    const sort = state.sorting[index]
                    return h.th
                      .key(column.key)
                      .class(styles.head)
                      .attrs({
                        scope: 'col',
                        'aria-sort':
                          index === 0
                            ? sort?.desc
                              ? 'descending'
                              : 'ascending'
                            : undefined,
                      })
                      .style({ textAlign: column.align })
                      .children(
                        sortable(column)
                          ? parts
                              .sort(
                                h.button
                                  .class(styles.quietButton)
                                  .attr(
                                    'aria-label',
                                    sortByLabel({ column: column.header }),
                                  ),
                                column.key,
                                faceted,
                              )
                              .children(
                                column.header,
                                IconSvgBehavior(h, {
                                  icon:
                                    sort === undefined
                                      ? ChevronsUpDown
                                      : sort.desc
                                        ? ChevronDown
                                        : ChevronUp,
                                  size: 'sm',
                                }),
                              )
                          : column.header,
                      )
                  }),
                  rowMenu
                    ? h.th
                        .class(styles.head)
                        .attrs({ scope: 'col', 'aria-label': actionsLabel })
                    : undefined,
                ),
              ),
              h.tbody.children(
                projection.rows.length === 0
                  ? h.tr.children(
                      h.td
                        .class(cn(styles.cell, styles.empty))
                        .attr('colspan', String(Math.max(1, shownCols)))
                        .children(emptyText),
                    )
                  : projection.rows.map((row, index) => {
                      const key = rowKey(row)
                      const checked = selected.has(key)
                      const label =
                        rowSelectionLabel?.(row) ??
                        selectRowLabel({
                          row:
                            projection.page * projection.pageSize + index + 1,
                        })
                      return h.tr
                        .key(key)
                        .class(styles.row)
                        .attrs({
                          'data-row-key': key,
                          'aria-selected': enableRowSelection
                            ? checked
                              ? 'true'
                              : 'false'
                            : undefined,
                        })
                        .children(
                          enableRowSelection
                            ? h.td
                                .class(styles.cell)
                                .children(
                                  parts.rowSelection(
                                    check(
                                      checked,
                                      label,
                                      !(isRowSelectable?.(row) ?? true),
                                    ),
                                    key,
                                    projection.selectableRowKeys,
                                  ),
                                )
                            : undefined,
                          visible.map(column =>
                            h.td
                              .key(column.key)
                              .class(cn(styles.cell, column.className))
                              .style({ textAlign: column.align })
                              .children(column.cell(row)),
                          ),
                          rowMenu
                            ? h.td
                                .class(cn(styles.cell, styles.rowActions))
                                .children(
                                  popover(
                                    `row-${key}`,
                                    rowActionsLabel({
                                      row:
                                        projection.page * projection.pageSize +
                                        index +
                                        1,
                                    }),
                                    '⋯',
                                    [
                                      parts
                                        .edit(
                                          h.button.class(styles.option),
                                          key,
                                        )
                                        .children(editLabel),
                                      valueChoice([key], valueMenu?.get(row)),
                                      h.div.class(styles.divider),
                                      parts
                                        .requestDelete(
                                          h.button.class(
                                            cn(styles.option, styles.danger),
                                          ),
                                          [key],
                                        )
                                        .children(deleteLabel),
                                    ],
                                  ),
                                )
                            : undefined,
                        )
                    }),
              ),
            ],
          },
          { container: styles.tableContainer },
        ),
      )

      const page = (target: number) =>
        DataTableAction.PageChanged({ page: target })
      const deleteCount = parts.deleteKeys.length
      const deleteTitle = deleteTitleText({ count: deleteCount })
      const alert = parts.alert
      return h.div
        .class(cn(styles.root, className))
        .attrs({ 'data-slot': 'data-table', dir: direction })
        .children(
          toolbar,
          state.selectedRowKeys.length === 0
            ? undefined
            : (actionBar?.(state.selectedRowKeys) ??
                (faceted
                  ? h.div
                      .class(styles.controls)
                      .attr('data-slot', 'data-table-actions')
                      .children(
                        h.span
                          .class(styles.count)
                          .attr('role', 'status')
                          .children(
                            selectedCountText({
                              count: state.selectedRowKeys.length,
                            }),
                          ),
                        valueChoice(state.selectedRowKeys),
                        parts
                          .requestExport(
                            h.button.class(styles.button),
                            state.selectedRowKeys,
                          )
                          .children(exportCsvLabel),
                        parts
                          .requestDelete(
                            h.button.class(cn(styles.button, styles.danger)),
                            state.selectedRowKeys,
                          )
                          .children(deleteLabel),
                        button(
                          clearSelectionLabel,
                          DataTableAction.SelectionSet({ keys: [] }),
                        ),
                      )
                  : undefined)),
          table,
          h.div
            .class(styles.footer)
            .attr('data-slot', 'data-table-footer')
            .children(
              h.span
                .class(styles.count)
                .attr('role', 'status')
                .children(
                  enableRowSelection
                    ? selectedRowsText({
                        selected: projection.selectedVisibleCount,
                        total: projection.filteredRowCount,
                      })
                    : rowCountText({ count: projection.filteredRowCount }),
                ),
              h.div.class(styles.controls).children(
                h.label.class(styles.controls).children(
                  rowsPerPageLabel,
                  parts
                    .choose(
                      h.select
                        .class(styles.input)
                        .attr('aria-label', rowsPerPageLabel),
                      value =>
                        DataTableAction.PageSizeChanged({
                          pageSize: Number(value),
                        }),
                    )
                    .value(String(projection.pageSize))
                    .children(
                      [...new Set([...pageSizeOptions, projection.pageSize])]
                        .filter(size => Number.isInteger(size) && size > 0)
                        .sort((a, b) => a - b)
                        .map(size =>
                          choice(
                            String(size),
                            String(size),
                            size === projection.pageSize,
                          ),
                        ),
                    ),
                ),
                h.span.class(styles.count).children(
                  pageText({
                    page: projection.page + 1,
                    pageCount: projection.pageCount,
                  }),
                ),
                faceted
                  ? button(firstPageLabel, page(0), projection.page === 0)
                  : undefined,
                pageButton(
                  previousPageLabel,
                  page(projection.page - 1),
                  projection.page === 0,
                ),
                ...Array.from({ length: projection.pageCount }, (_, index) =>
                  parts
                    .button(
                      h.button
                        .class(
                          cn(
                            styles.button,
                            index === projection.page ? 'bg-muted' : undefined,
                          ),
                        )
                        .style({
                          minHeight: '2rem',
                          height: '2rem',
                          paddingInline: '0.625rem',
                        })
                        .attr(
                          'aria-current',
                          index === projection.page ? 'page' : undefined,
                        ),
                      page(index),
                    )
                    .children(String(index + 1)),
                ),
                pageButton(
                  nextPageLabel,
                  page(projection.page + 1),
                  projection.page >= projection.pageCount - 1,
                ),
                faceted
                  ? pageButton(
                      lastPageLabel,
                      page(projection.pageCount - 1),
                      projection.page >= projection.pageCount - 1,
                    )
                  : undefined,
              ),
            ),
          alert.portal(h.div.attr('data-slot', 'data-table-delete'))?.children(
            alert.backdrop(h.div.class(styles.alertBackdrop)),
            alert.viewport(h.div.class(styles.alertViewport)).children(
              alert
                .popup(h.div.class(styles.alert))
                .attr('role', 'alertdialog')
                .children(
                  alert
                    .title(h.h2.class(styles.alertTitle))
                    .children(deleteTitle),
                  alert
                    .description(h.p.class(styles.muted))
                    .children(deleteDescriptionText),
                  h.div
                    .class(styles.alertActions)
                    .children(
                      alert
                        .initialFocus(
                          alert.close(h.button.class(styles.button)),
                        )
                        .children(cancelLabel),
                      parts
                        .confirmDelete(
                          h.button.class(cn(styles.button, styles.danger)),
                        )
                        .children(deleteLabel),
                    ),
                ),
            ),
          ),
        )
    },
  })
}
