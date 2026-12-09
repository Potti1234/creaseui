import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { View } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { HtmlLocator, HtmlPlay } from 'effect/ui/html/testing'
import { Locator, TestHost } from 'effect/ui/testing'
import { Effect, Schema } from 'effect'

import {
  DonutChart,
  EChart,
  defaultChartLabels,
  defaultDonutChartLabels,
  type ChartLabels,
} from '../src/ui/chart'
import {
  Command,
  defaultCommandLabels,
  type CommandLabels,
} from '../src/ui/command'
import {
  DataGrid,
  DataGridMessage,
  defaultDataGridLabels,
  type DataGridColumn,
  type DataGridLabels,
} from '../src/ui/data-grid'
import {
  DataTable,
  defaultDataTableLabels,
  initDataTable,
  type DataTableColumn,
  type DataTableLabels,
} from '../src/ui/data-table'
import { definedProps } from '../src/lib/defined'

/* Data Grid, Data Table, Command and Chart write their texts in English
   unless the caller passes its own, as a German consumer does here. Every
   text with a value is a function of a named argument, so the caller can
   pluralize. */

type Content = (h: Html.H<'Picked'>) => View.Content<'Picked', never>

const fixture = (name: string, view: Content) =>
  Html.component({
    name,
    model: Schema.Null,
    message: Schema.Literal('Picked'),
  }).make({ init: () => null, update: $ => $.model, view })

const render = (view: Content) =>
  Effect.runPromise(
    HtmlServer.renderToHtml(fixture('LabelsDataFixture', view), {}),
  ).then(({ html }) => html)

const play = (
  view: Content,
  steps: (
    play: HtmlPlay.HtmlPlay<null, 'Picked', never>,
    host: TestHost.TestHost,
  ) => Effect.Effect<void, unknown>,
) =>
  Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const driver = yield* HtmlPlay.make(
          fixture('LabelsDataPlayFixture', view),
          {},
        )
        yield* steps(driver, yield* TestHost.TestHost)
      }),
    ).pipe(Effect.provide(TestHost.layer())),
  )

/** Hands the grid a message as its pointer and keyboard mount would. */
const fromGridMount = (
  host: TestHost.TestHost,
  message: typeof DataGridMessage.Type,
) => {
  const mount = host.host
    .mounts()
    .find(({ mount }) => mount.name === 'CreaseDataGridInteractions')
  assert.ok(mount, 'the grid mount is live')
  mount.answer(message)
}

const record =
  <A>(calls: A[], text: string) =>
  (args: A) => {
    calls.push(args)
    return text
  }

/** The distinct arguments a text was asked for; a view may render twice. */
const distinct = <A>(calls: readonly A[]) => [
  ...new Map(calls.map(call => [JSON.stringify(call), call])).values(),
]

/* ---- Data Grid ---- */

type Person = {
  readonly id: string
  readonly name: string
  readonly age: number
  readonly done: boolean
}

const people: readonly Person[] = [
  { id: '1', name: 'Ada', age: 36, done: true },
  { id: '2', name: 'Grace', age: 45, done: false },
]

const gridColumns: readonly DataGridColumn<Person>[] = [
  {
    id: 'name',
    header: 'Name',
    variant: 'text',
    width: 160,
    get: person => person.name,
  },
  {
    id: 'age',
    header: 'Age',
    variant: 'number',
    numberMin: 0,
    numberMax: 120,
    width: 100,
    get: person => String(person.age),
  },
  {
    id: 'done',
    header: 'Done',
    variant: 'checkbox',
    width: 100,
    get: person => String(person.done),
    getBoolean: person => person.done,
  },
  {
    id: 'files',
    header: 'Files',
    variant: 'file',
    width: 160,
    get: () => '',
    getFiles: person =>
      person.id === '1'
        ? [{ id: 'cv', name: 'cv.pdf', size: 1, type: 'pdf', url: '/cv.pdf' }]
        : [],
  },
]

const germanGrid = {
  label: 'Personen',
  viewportLabel: ({ label }) => `${label}, Bildlauf`,
  toggleDirectionLabel: 'Richtung wechseln',
  directionText: ({ direction }) =>
    direction === 'ltr' ? 'Links nach rechts' : 'Rechts nach links',
  filterButtonLabel: ({ activeCount }) =>
    activeCount === 0 ? 'Filtern' : `Filtern (${activeCount})`,
  filterHeadingText: 'Filter',
  filterColumnLabel: ({ column }) => `${column} filtern`,
  sortButtonLabel: 'Ordnen',
  sortHeadingText: 'Ordnen nach',
  rowHeightLabel: ({ rowHeight }) =>
    rowHeight === 'short' ? 'Niedrig' : 'Höher',
  rowHeightHeadingText: 'Zeilenhöhe',
  viewButtonLabel: 'Ansicht',
  toggleColumnsText: 'Spalten zeigen',
  columnActionsLabel: 'Spaltenaktionen',
  columnMenuLabel: ({ column }) => `Menü ${column}`,
  searchLabel: 'Tabelle durchsuchen',
  searchPlaceholderText: 'Tabelle durchsuchen …',
  searchHintText: 'Zum Suchen tippen',
  noMatchesText: 'Keine Treffer',
  matchCountText: ({ match, count }) =>
    `${match} von ${count} ${count === 1 ? 'Treffer' : 'Treffern'}`,
  previousMatchLabel: 'Vorheriger Treffer',
  nextMatchLabel: 'Nächster Treffer',
  closeSearchLabel: 'Suche schließen',
  editCellLabel: ({ column }) => `${column} bearbeiten`,
  filterOptionsPlaceholderText: 'Optionen filtern …',
  noMatchingOptionsText: 'Keine passenden Optionen.',
  clearAllLabel: 'Alle entfernen',
  doneLabel: 'Fertig',
  saveLabel: 'Speichern',
  cancelLabel: 'Abbrechen',
  removeFileLabel: ({ name }) => `${name} entfernen`,
  numberErrorText: ({ min, max }) => `Zahl von ${min} bis ${max} eingeben.`,
  checkboxCellLabel: ({ column, row }) => `${column}, Zeile ${row}`,
  addRowLabel: 'Zeile hinzufügen',
  rowSelectionHeaderLabel: 'Zeilenauswahl',
  selectAllRowsLabel: 'Alle Zeilen auswählen',
  selectRowLabel: ({ row }) => `Zeile ${row} auswählen`,
  noResultsText: 'Keine Ergebnisse.',
  cellActionsLabel: 'Zellaktionen',
  selectedCountText: ({ count }) => `${count} ausgewählt`,
  deleteSelectedRowsLabel: 'Ausgewählte Zeilen löschen',
  copyLabel: 'Kopieren',
  cutLabel: 'Ausschneiden',
  pasteLabel: 'Einfügen',
  clearCellsLabel: 'Zellen leeren',
  deleteRowLabel: 'Zeile löschen',
  sortAscendingLabel: 'Aufsteigend',
  sortDescendingLabel: 'Absteigend',
  removeSortLabel: 'Ordnung entfernen',
  hideColumnLabel: 'Spalte ausblenden',
  filesRejectedText: 'Einige Dateien sind zu groß.',
} satisfies Required<Omit<DataGridLabels, 'calendarLabels'>>

const grid = (
  h: Html.H<'Picked'>,
  labels: DataGridLabels = {},
  rows: readonly Person[] = people,
) =>
  DataGrid(h, {
    ...labels,
    key: 'people',
    id: 'people',
    rows,
    columns: gridColumns,
    rowKey: person => person.id,
    direction: 'ltr',
  })

test('Data Grid writes its texts in English by default', async () => {
  const html = await render(h => grid(h))
  assert.match(html, /role="grid"[^>]*aria-label="Data grid"/)
  assert.match(html, /aria-label="Data grid viewport"/)
  assert.match(html, /aria-label="Toggle direction"[^>]*>LTR</)
  assert.match(html, />Filter</)
  assert.match(html, />Sort</)
  assert.match(html, />Short</)
  assert.match(html, />View</)
  assert.match(html, /aria-label="Row selection"/)
  assert.match(html, /aria-label="Select all rows"/)
  assert.match(html, /aria-label="Select row 1"/)
  assert.match(html, /aria-label="Select row 2"/)
  assert.match(html, /aria-label="Name column menu"/)
  assert.match(html, /aria-label="Done, row 1"/)
  assert.match(html, />Add row</)
  const empty = await render(h => grid(h, {}, []))
  assert.match(empty, />No results\.</)
})

test('Data Grid takes its own texts and passes the values to them', async () => {
  const filterCounts: { readonly activeCount: number }[] = []
  const rowsAsked: { readonly row: number }[] = []
  const cells: { readonly column: string; readonly row: number }[] = []
  const html = await render(h =>
    grid(h, {
      ...germanGrid,
      filterButtonLabel: record(filterCounts, 'Filtern'),
      selectRowLabel: args => {
        rowsAsked.push(args)
        return germanGrid.selectRowLabel(args)
      },
      checkboxCellLabel: args => {
        cells.push(args)
        return germanGrid.checkboxCellLabel(args)
      },
    }),
  )
  assert.match(html, /role="grid"[^>]*aria-label="Personen"/)
  assert.match(html, /aria-label="Personen, Bildlauf"/)
  assert.match(html, /aria-label="Richtung wechseln"[^>]*>Links nach rechts</)
  assert.match(html, />Filtern</)
  assert.match(html, />Ordnen</)
  assert.match(html, />Niedrig</)
  assert.match(html, />Ansicht</)
  assert.match(html, /aria-label="Zeilenauswahl"/)
  assert.match(html, /aria-label="Alle Zeilen auswählen"/)
  assert.match(html, /aria-label="Zeile 2 auswählen"/)
  assert.match(html, /aria-label="Menü Name"/)
  assert.match(html, /aria-label="Done, Zeile 1"/)
  assert.match(html, />Zeile hinzufügen</)
  assert.deepEqual(distinct(filterCounts), [{ activeCount: 0 }])
  assert.deepEqual(distinct(rowsAsked), [{ row: 1 }, { row: 2 }])
  assert.deepEqual(distinct(cells), [
    { column: 'Done', row: 1 },
    { column: 'Done', row: 2 },
  ])
  assert.doesNotMatch(
    html,
    /Data grid|Toggle direction|>LTR<|>Short<|>View<|Row selection|Select |column menu|row 1|Add row/,
  )
  const empty = await render(h => grid(h, germanGrid, []))
  assert.match(empty, />Keine Ergebnisse\.</)
  assert.doesNotMatch(empty, /No results/)
})

test('Data Grid uses its own texts in search, editors, menus and status', () =>
  play(
    h => grid(h, germanGrid),
    (driver, host) =>
      Effect.gen(function* () {
        // Row selection.
        yield* driver.click(
          HtmlLocator.role('checkbox', { name: 'Zeile 1 auswählen' }),
        )
        yield* driver
          .expect(HtmlLocator.role('status'))
          .toHaveText('1 ausgewählt')
        yield* driver
          .expect(
            HtmlLocator.role('button', { name: 'Ausgewählte Zeilen löschen' }),
          )
          .toExist()

        // Search.
        fromGridMount(
          host,
          DataGridMessage.Keyed({ key: 'f', shift: false, mod: true }),
        )
        const search = HtmlLocator.role('searchbox', {
          name: 'Tabelle durchsuchen',
        })
        yield* driver
          .expect(search)
          .toHaveAttribute('placeholder', 'Tabelle durchsuchen …')
        assert.match(driver.root.text(), /Zum Suchen tippen/)
        yield* driver.type(search, 'Ada')
        assert.match(driver.root.text(), /1 von 1 Treffer(?!n)/)
        yield* driver.type(search, 'zzz')
        assert.match(driver.root.text(), /Keine Treffer/)
        for (const name of [
          'Vorheriger Treffer',
          'Nächster Treffer',
          'Suche schließen',
        ])
          yield* driver.expect(HtmlLocator.role('button', { name })).toExist()
        yield* driver.click(
          HtmlLocator.role('button', { name: 'Suche schließen' }),
        )

        // Number editor and its error.
        fromGridMount(
          host,
          DataGridMessage.Started({
            cell: { row: '1', column: 'age' },
            seed: null,
          }),
        )
        yield* driver
          .expect(HtmlLocator.label('Age bearbeiten'))
          .toHaveAttribute('data-grid-number-input', '')
        yield* driver
          .expect(HtmlLocator.role('button', { name: 'Speichern' }))
          .toExist()
        yield* driver
          .expect(HtmlLocator.role('button', { name: 'Abbrechen' }))
          .toExist()
        fromGridMount(
          host,
          DataGridMessage.NumberSaved({
            cell: { row: '1', column: 'age' },
            value: '500',
            badInput: false,
            move: 'none',
          }),
        )
        yield* driver
          .expect(HtmlLocator.role('alert'))
          .toHaveText('Zahl von 0 bis 120 eingeben.')
        yield* driver.click(HtmlLocator.role('button', { name: 'Abbrechen' }))

        // File editor.
        fromGridMount(
          host,
          DataGridMessage.Started({
            cell: { row: '1', column: 'files' },
            seed: null,
          }),
        )
        yield* driver
          .expect(HtmlLocator.role('button', { name: 'cv.pdf entfernen' }))
          .toExist()
        yield* driver
          .expect(HtmlLocator.role('button', { name: 'Fertig' }))
          .toExist()
        fromGridMount(host, DataGridMessage.FilesRejected())
        yield* driver
          .expect(Locator.text('Einige Dateien sind zu groß.'))
          .toExist()
        fromGridMount(host, DataGridMessage.Canceled())

        // Cell context menu.
        fromGridMount(host, DataGridMessage.ContextOpened())
        yield* driver
          .expect(HtmlLocator.role('menu', { name: 'Zellaktionen' }))
          .toExist()
        for (const name of [
          'Kopieren',
          'Ausschneiden',
          'Einfügen',
          'Zellen leeren',
          'Zeile löschen',
        ])
          yield* driver.expect(HtmlLocator.role('menuitem', { name })).toExist()
        fromGridMount(host, DataGridMessage.ContextClosed())

        // Column menu.
        yield* driver.click(HtmlLocator.role('button', { name: 'Menü Name' }))
        yield* driver
          .expect(HtmlLocator.role('menu', { name: 'Menü Name' }))
          .toExist()
        const menu = driver.root.text()
        for (const text of ['Aufsteigend', 'Absteigend', 'Spalte ausblenden'])
          assert.ok(menu.includes(text), text)
        assert.doesNotMatch(
          driver.root.text(),
          /Search grid|matches|Edit |Save|Cancel|Copy|Sort asc|Hide column|selected/,
        )
      }),
  ))

test('Data Grid number errors default to English bounds', () => {
  const { numberErrorText } = defaultDataGridLabels
  assert.equal(
    numberErrorText({ min: 0, max: 120 }),
    'Enter a number from 0 to 120.',
  )
  assert.equal(
    numberErrorText({ min: 1, max: undefined }),
    'Enter a number of at least 1.',
  )
  assert.equal(
    numberErrorText({ min: undefined, max: 9 }),
    'Enter a number of at most 9.',
  )
  assert.equal(
    numberErrorText({ min: undefined, max: undefined }),
    'Enter a number.',
  )
})

/* ---- Data Table ---- */

type Invoice = {
  readonly id: string
  readonly customer: string
  readonly status: string
  readonly amount: number
  readonly date: string
}

const invoices: readonly Invoice[] = [
  { id: 'a', customer: 'Ada', status: 'paid', amount: 10, date: '2026-01-02' },
  { id: 'b', customer: 'Bo', status: 'open', amount: 20, date: '2026-02-03' },
  { id: 'c', customer: 'Cy', status: 'open', amount: 30, date: '2026-03-04' },
]

const tableColumns: readonly DataTableColumn<Invoice, 'Picked'>[] = [
  {
    key: 'customer',
    header: 'Customer',
    cell: row => row.customer,
    sortValue: row => row.customer,
  },
  {
    key: 'status',
    header: 'Status',
    cell: row => row.status,
    get: row => row.status,
    filterVariant: 'options',
    options: [
      { value: 'paid', label: 'Paid' },
      { value: 'open', label: 'Open' },
    ],
  },
  {
    key: 'amount',
    header: 'Amount',
    cell: row => String(row.amount),
    getNumber: row => row.amount,
    filterVariant: 'range',
  },
  {
    key: 'date',
    header: 'Date',
    cell: row => row.date,
    getDate: row => Date.parse(row.date),
    filterVariant: 'date',
  },
]

const germanTable = {
  ariaLabel: 'Rechnungen',
  emptyText: 'Keine Rechnungen.',
  filterPlaceholder: 'Zeilen filtern …',
  searchAriaLabel: 'Zeilen filtern',
  deleteItemLabel: 'Rechnung',
  filterColumnLabel: ({ column }) => `${column} filtern`,
  dateAfterText: ({ date }) => `ab ${date}`,
  dateBeforeText: ({ date }) => `bis ${date}`,
  minimumLabel: 'Mindestens',
  maximumLabel: 'Höchstens',
  rangeThumbLabel: ({ endpoint, column }) =>
    `${column} ${endpoint === 'min' ? 'von' : 'bis'}`,
  fromLabel: 'Von',
  toLabel: 'Bis',
  clearLabel: 'Leeren',
  clearFiltersLabel: 'Filter zurücksetzen',
  sortLabel: 'Ordnen',
  sortColumnsLabel: 'Spalten ordnen',
  sortColumnLabel: ({ position }) => `Ordnungsspalte ${position}`,
  sortDirectionLabel: ({ position }) => `Richtung ${position}`,
  ascendingLabel: 'Aufsteigend',
  descendingLabel: 'Absteigend',
  moveUpLabel: 'Nach oben',
  moveDownLabel: 'Nach unten',
  removeSortLabel: 'Ordnung entfernen',
  addSortColumnLabel: 'Ordnungsspalte hinzufügen',
  resetSortLabel: 'Ordnung zurücksetzen',
  columnVisibilityLabel: 'Spalten ein- und ausblenden',
  viewLabel: 'Ansicht',
  columnsLabel: 'Spalten',
  selectRowsLabel: 'Zeilen auswählen',
  selectAllRowsLabel: 'Alle Zeilen auswählen',
  selectRowLabel: ({ row }) => `Zeile ${row} auswählen`,
  sortByLabel: ({ column }) => `Nach ${column} ordnen`,
  actionsLabel: 'Aktionen',
  rowActionsLabel: ({ row }) => `Aktionen für Zeile ${row}`,
  editLabel: 'Bearbeiten',
  deleteLabel: 'Löschen',
  selectedCountText: ({ count }) => `${count} ausgewählt`,
  exportCsvLabel: 'CSV exportieren',
  clearSelectionLabel: 'Auswahl aufheben',
  selectedRowsText: ({ selected, total }) =>
    `${selected} von ${total} Zeilen ausgewählt.`,
  rowCountText: ({ count }) => (count === 1 ? '1 Zeile' : `${count} Zeilen`),
  rowsPerPageLabel: 'Zeilen pro Seite',
  pageText: ({ page, pageCount }) => `Seite ${page} von ${pageCount}`,
  firstPageLabel: 'Erste Seite',
  previousPageLabel: 'Zurück',
  nextPageLabel: 'Weiter',
  lastPageLabel: 'Letzte Seite',
  deleteTitleText: ({ count }) =>
    count === 1 ? 'Rechnung löschen?' : `${count} Rechnungen löschen?`,
  deleteDescriptionText: 'Das lässt sich nicht rückgängig machen.',
  cancelLabel: 'Abbrechen',
} satisfies Required<Omit<DataTableLabels, 'calendarLabels'>>

const table = (
  h: Html.H<'Picked'>,
  labels: DataTableLabels = {},
  faceted = true,
) => {
  const variant: 'faceted' | undefined = faceted ? 'faceted' : undefined
  return DataTable(h, {
    ...labels,
    ...definedProps({ variant }),
    key: faceted ? 'invoices' : 'plain-invoices',
    id: faceted ? 'invoices' : 'plain-invoices',
    rows: invoices,
    columns: tableColumns,
    rowKey: row => row.id,
    filterText: row => row.customer,
    enableRowSelection: faceted,
    enableColumnVisibility: true,
    props: {
      defaultState: {
        ...initDataTable(10, [{ id: 'customer', desc: false }]),
        dateFilters: { date: { from: '2026-01-01', to: '' } },
      },
    },
  })
}

test('Data Table writes its texts in English by default', async () => {
  const html = await render(h => h.div.children(table(h), table(h, {}, false)))
  assert.match(html, /aria-label="Data table"/)
  assert.match(html, /placeholder="Filter rows…"[^>]*aria-label="Filter rows"/)
  assert.match(html, /aria-label="Filter Status"[^>]*>\+ Status</)
  assert.match(html, /aria-label="Filter Date"[^>]*>Date · After 2026-01-01</)
  assert.match(html, /aria-label="Sort columns"[^>]*>Sort</)
  assert.match(html, /aria-label="Show and hide columns"[^>]*>View</)
  assert.match(html, /aria-label="Show and hide columns"[^>]*>Columns</)
  assert.match(html, /aria-label="Select rows"/)
  assert.match(html, /aria-label="Select all rows"/)
  assert.match(html, /aria-label="Select row 3"/)
  assert.match(html, /aria-label="Sort by Customer"/)
  assert.match(html, /aria-label="Actions"/)
  assert.match(html, /aria-label="Actions for row 2"/)
  assert.match(html, />0 of 3 rows selected\.</)
  assert.match(html, />3 rows</)
  assert.match(html, /Rows per page/)
  assert.match(html, />Page 1 of 1</)
  assert.match(html, />First page</)
  assert.match(html, />Previous</)
  assert.match(html, />Next</)
  assert.match(html, />Last page</)
  assert.equal(
    defaultDataTableLabels.deleteTitleText({ count: 2 }),
    'Delete 2 selected rows?',
  )
  assert.equal(
    defaultDataTableLabels.rangeThumbLabel({ endpoint: 'max', column: 'Fee' }),
    'Maximum Fee',
  )
})

test('Data Table takes its own texts and passes the values to them', async () => {
  const pages: { readonly page: number; readonly pageCount: number }[] = []
  const counts: { readonly selected: number; readonly total: number }[] = []
  const html = await render(h =>
    h.div.children(
      table(h, {
        ...germanTable,
        pageText: record(pages, 'Seite eins'),
        selectedRowsText: record(counts, 'nichts ausgewählt'),
      }),
      table(h, germanTable, false),
    ),
  )
  assert.match(html, /aria-label="Rechnungen"/)
  assert.match(
    html,
    /placeholder="Zeilen filtern …"[^>]*aria-label="Zeilen filtern"/,
  )
  assert.match(html, /aria-label="Status filtern"[^>]*>\+ Status</)
  assert.match(html, /aria-label="Date filtern"[^>]*>Date · ab 2026-01-01</)
  assert.match(html, /aria-label="Spalten ordnen"[^>]*>Ordnen</)
  assert.match(html, /aria-label="Spalten ein- und ausblenden"[^>]*>Ansicht</)
  assert.match(html, /aria-label="Spalten ein- und ausblenden"[^>]*>Spalten</)
  assert.match(html, /aria-label="Zeilen auswählen"/)
  assert.match(html, /aria-label="Alle Zeilen auswählen"/)
  assert.match(html, /aria-label="Zeile 3 auswählen"/)
  assert.match(html, /aria-label="Nach Customer ordnen"/)
  assert.match(html, /aria-label="Aktionen"/)
  assert.match(html, /aria-label="Aktionen für Zeile 2"/)
  assert.match(html, />nichts ausgewählt</)
  assert.match(html, />3 Zeilen</)
  assert.match(html, /Zeilen pro Seite/)
  assert.match(html, />Seite eins</)
  assert.match(html, />Erste Seite</)
  assert.match(html, />Zurück</)
  assert.match(html, />Weiter</)
  assert.match(html, />Letzte Seite</)
  assert.deepEqual(distinct(pages), [{ page: 1, pageCount: 1 }])
  assert.deepEqual(distinct(counts), [{ selected: 0, total: 3 }])
  assert.doesNotMatch(
    html,
    /Data table|Filter rows|Filter Status|After |Sort columns|Show and hide|Select |Sort by|Actions|rows selected|3 rows|Rows per page|Page 1|First page|Previous|Next|Last page/,
  )
})

test('Data Table uses its own texts in panels, selection and confirmation', () =>
  play(
    h => table(h, germanTable),
    driver =>
      Effect.gen(function* () {
        // Sort panel.
        yield* driver.click(
          HtmlLocator.role('button', { name: 'Spalten ordnen' }),
        )
        for (const name of ['Ordnungsspalte 1', 'Richtung 1'])
          yield* driver.expect(HtmlLocator.role('combobox', { name })).toExist()
        yield* driver
          .expect(
            HtmlLocator.role('combobox', { name: 'Ordnungsspalte hinzufügen' }),
          )
          .toExist()
        for (const name of [
          'Nach oben',
          'Nach unten',
          'Ordnung entfernen',
          'Ordnung zurücksetzen',
        ])
          yield* driver.expect(HtmlLocator.role('button', { name })).toExist()
        assert.match(driver.root.text(), /Aufsteigend/)
        assert.match(driver.root.text(), /Absteigend/)

        // Range facet.
        yield* driver.click(
          HtmlLocator.role('button', { name: 'Amount filtern' }),
        )
        yield* driver
          .expect(HtmlLocator.role('dialog', { name: 'Amount filtern' }))
          .toExist()
        yield* driver.expect(HtmlLocator.label('Mindestens')).toExist()
        yield* driver.expect(HtmlLocator.label('Höchstens')).toExist()
        yield* driver
          .expect(HtmlLocator.role('slider', { name: 'Amount von' }))
          .toExist()
        yield* driver
          .expect(HtmlLocator.role('slider', { name: 'Amount bis' }))
          .toExist()

        // Date facet.
        yield* driver.click(
          HtmlLocator.role('button', { name: 'Date filtern' }),
        )
        yield* driver.expect(HtmlLocator.label('Von')).toExist()
        yield* driver.expect(HtmlLocator.label('Bis')).toExist()
        yield* driver
          .expect(HtmlLocator.role('button', { name: 'Leeren' }))
          .toExist()

        // Selection.
        yield* driver.click(
          HtmlLocator.role('checkbox', { name: 'Zeile 1 auswählen' }),
        )
        assert.match(driver.root.text(), /1 ausgewählt/)
        assert.match(driver.root.text(), /1 von 3 Zeilen ausgewählt\./)
        for (const name of ['CSV exportieren', 'Auswahl aufheben'])
          yield* driver.expect(HtmlLocator.role('button', { name })).toExist()
        yield* driver.click(
          HtmlLocator.role('checkbox', { name: 'Alle Zeilen auswählen' }),
        )
        yield* driver.click(HtmlLocator.role('button', { name: 'Löschen' }))
        yield* driver
          .expect(
            HtmlLocator.role('alertdialog', { name: '3 Rechnungen löschen?' }),
          )
          .toExist()
        assert.match(
          driver.root.text(),
          /Das lässt sich nicht rückgängig machen\./,
        )
        yield* driver.click(HtmlLocator.role('button', { name: 'Abbrechen' }))
        assert.doesNotMatch(
          driver.root.text(),
          /Sort column|Ascending|Move up|Remove sort|Minimum|Maximum|From|Clear|selected|Export CSV|Delete|This action/,
        )
      }),
  ))

test('Data Table names a single row in its delete confirmation', () =>
  play(
    h => h.div.children(table(h, { deleteItemLabel: 'invoice' })),
    driver =>
      Effect.gen(function* () {
        yield* driver.click(
          HtmlLocator.role('button', { name: 'Actions for row 1' }),
        )
        yield* driver.click(HtmlLocator.role('button', { name: 'Delete' }))
        yield* driver
          .expect(
            HtmlLocator.role('alertdialog', { name: 'Delete this invoice?' }),
          )
          .toExist()
        assert.match(driver.root.text(), /This action cannot be undone\./)
      }),
  ))

/* ---- Command ---- */

const items = ['Apple', 'Apricot', 'Avocado'].map(label => ({
  value: label.toLowerCase(),
  label,
}))

const command = (
  h: Html.H<'Picked'>,
  key: string,
  props: {
    readonly status?: 'ready' | 'loading'
    readonly defaultQuery?: string
    readonly maxVisibleItems?: number
  },
  labels: CommandLabels = {},
) => Command(h, { ...labels, key, props: { ...props, id: key, items } })

const commands = (h: Html.H<'Picked'>, labels: CommandLabels = {}) =>
  h.div.children(
    command(h, 'loading', { status: 'loading' }, labels),
    command(h, 'empty', { defaultQuery: 'zzz' }, labels),
    command(h, 'more', { defaultQuery: 'a', maxVisibleItems: 1 }, labels),
  )

test('Command writes its texts in English by default', async () => {
  const html = await render(h => commands(h))
  assert.match(html, /aria-label="Search commands"/)
  assert.match(html, />Loading…</)
  assert.match(html, />No results found\.</)
  assert.match(html, />Showing 1 of 3 results</)
  assert.match(html, /aria-live="polite"[^>]*>3 results</)
  assert.equal(defaultCommandLabels.resultCountText({ count: 1 }), '1 result')
})

test('Command takes its own texts and passes the counts to them', async () => {
  const more: { readonly visible: number; readonly total: number }[] = []
  const counts: { readonly count: number }[] = []
  const html = await render(h =>
    commands(h, {
      label: 'Befehle durchsuchen',
      emptyContent: 'Nichts gefunden.',
      loadingContent: 'Lädt …',
      moreResultsText: args => {
        more.push(args)
        return `${args.visible} von ${args.total} Ergebnissen`
      },
      resultCountText: args => {
        counts.push(args)
        return args.count === 1 ? '1 Ergebnis' : `${args.count} Ergebnisse`
      },
    }),
  )
  assert.match(html, /aria-label="Befehle durchsuchen"/)
  assert.match(html, />Lädt …</)
  assert.match(html, />Nichts gefunden\.</)
  assert.match(html, />1 von 3 Ergebnissen</)
  assert.match(html, /aria-live="polite"[^>]*>3 Ergebnisse</)
  assert.deepEqual(distinct(more), [{ visible: 1, total: 3 }])
  assert.deepEqual(distinct(counts), [{ count: 3 }])
  assert.doesNotMatch(
    html,
    /Search commands|Loading|No results|Showing|results/,
  )
})

/* ---- Chart ---- */

const states = ['loading', 'empty', 'error'] as const

const charts = (h: Html.H<'Picked'>, labels: ChartLabels = {}) =>
  h.div.children(
    states.map(state =>
      EChart(h, {
        ...labels,
        hostId: `chart-${state}`,
        ariaLabel: 'Revenue',
        accessibleAlternative: 'Revenue table',
        toMessage: () => 'Picked',
        state,
      }),
    ),
  )

test('Chart writes its status texts in English by default', async () => {
  const html = await render(h =>
    h.div.children(charts(h), DonutChart(h, { value: 5, max: 10 })),
  )
  assert.match(html, /data-slot="echart-loading"[^>]*>Loading chart…</)
  assert.match(html, /data-slot="echart-empty"[^>]*>No chart data available\.</)
  assert.match(
    html,
    /data-slot="echart-error"[^>]*>Chart could not be loaded\.</,
  )
  assert.match(html, /aria-label="50% of 10"/)
  assert.deepEqual(defaultChartLabels, {
    loadingText: 'Loading chart…',
    emptyText: 'No chart data available.',
    errorText: 'Chart could not be loaded.',
  })
  assert.equal(
    defaultDonutChartLabels.valueLabel({ percent: 25, max: 4 }),
    '25% of 4',
  )
})

test('Chart takes its own status texts and donut name', async () => {
  const donuts: { readonly percent: number; readonly max: number }[] = []
  const html = await render(h =>
    h.div.children(
      charts(h, {
        loadingText: 'Diagramm lädt …',
        emptyText: 'Keine Daten.',
        errorText: 'Diagramm nicht geladen.',
      }),
      DonutChart(h, {
        value: 3,
        max: 4,
        valueLabel: record(donuts, '75 Prozent von 4'),
      }),
      EChart(h, {
        hostId: 'chart-override',
        ariaLabel: 'Revenue',
        accessibleAlternative: 'Revenue table',
        toMessage: () => 'Picked',
        state: 'empty',
        emptyText: 'Keine Daten.',
        statusText: 'Eigener Status',
      }),
    ),
  )
  assert.match(html, /data-slot="echart-loading"[^>]*>Diagramm lädt …</)
  assert.match(html, /data-slot="echart-empty"[^>]*>Keine Daten\.</)
  assert.match(html, /data-slot="echart-error"[^>]*>Diagramm nicht geladen\.</)
  assert.match(html, /data-slot="echart-empty"[^>]*>Eigener Status</)
  assert.match(html, /aria-label="75 Prozent von 4"/)
  assert.deepEqual(distinct(donuts), [{ percent: 75, max: 4 }])
  assert.doesNotMatch(html, /Loading chart|No chart data|could not be loaded/)
})
