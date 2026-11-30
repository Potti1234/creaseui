import { Command, UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import { Button, DataTable, Dialog, Input } from '#components'
import {
  applyBulkValue,
  DataTableEvents,
  DataTableState,
  downloadRowsCsv,
  initDataTable,
  projectDataTable,
  removeRowsByKeys,
  type DataTableConfig,
} from '../../behaviors/data-table'
import {
  defineComponentDocs,
  type DocsExampleImplementation,
  type DocsMessage,
} from '../types'
import { exampleApplicationSource } from './source'

const Payment = Schema.Struct({
  id: Schema.String,
  status: Schema.String,
  email: Schema.String,
  amount: Schema.Number,
})
type Payment = typeof Payment.Type

const rows: readonly Payment[] = [
  { id: '728ed52f', status: 'success', email: 'm@example.com', amount: 100 },
  { id: '489e1d42', status: 'pending', email: 'a@example.com', amount: 125 },
  { id: 'f7a4b3c2', status: 'processing', email: 's@example.com', amount: 250 },
  { id: 'aa91df03', status: 'success', email: 'j@example.com', amount: 75 },
  { id: '6dc9a830', status: 'failed', email: 'r@example.com', amount: 340 },
  { id: '4cb3d780', status: 'pending', email: 't@example.com', amount: 88 },
  { id: '91be24c7', status: 'success', email: 'k@example.com', amount: 410 },
  { id: 'c37fa912', status: 'processing', email: 'd@example.com', amount: 64 },
  { id: '5e08d1b4', status: 'failed', email: 'n@example.com', amount: 190 },
  { id: '8b2f6e51', status: 'pending', email: 'p@example.com', amount: 230 },
  { id: '0d94ab68', status: 'success', email: 'g@example.com', amount: 155 },
  { id: 'f61c3d29', status: 'processing', email: 'w@example.com', amount: 99 },
  { id: '3a7e90b5', status: 'pending', email: 'v@example.com', amount: 275 },
  { id: 'be5417c8', status: 'success', email: 'l@example.com', amount: 320 },
  { id: '72d8f4a1', status: 'failed', email: 'o@example.com', amount: 48 },
  { id: 'a9c35b76', status: 'pending', email: 'u@example.com', amount: 132 },
]
const statusOptions = [
  { value: 'success', label: 'Success' },
  { value: 'pending', label: 'Pending' },
  { value: 'processing', label: 'Processing' },
  { value: 'failed', label: 'Failed' },
]
const rowKey = (row: Payment) => row.id
const columns = [
  {
    key: 'status',
    header: 'Status',
    get: (row: Payment) => row.status,
    sortValue: (row: Payment) => row.status,
    set: (row: Payment, status: string) => ({ ...row, status }),
  },
  {
    key: 'email',
    header: 'Email',
    get: (row: Payment) => row.email,
    sortValue: (row: Payment) => row.email,
  },
  {
    key: 'amount',
    header: 'Amount',
    get: (row: Payment) => String(row.amount),
    sortValue: (row: Payment) => row.amount,
    getNumber: (row: Payment) => row.amount,
  },
] as const satisfies DataTableConfig<Payment>['columns']
const config = { rowKey, columns }

const AmountDraft = Schema.Struct({
  key: Schema.String,
  value: Schema.String,
  invalid: Schema.Boolean,
})
const EditorMessage = UiSchema.TaggedEnum({
  DraftedAmount: { value: Schema.String },
  SubmittedAmount: {},
  DismissedAmount: {},
})
const Message = Schema.Union([DataTableEvents, EditorMessage])
const paymentAmount = (value: string) => {
  const text = value.trim()
  return /^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/u.test(text) ? Number(text) : NaN
}

const DataTableDemo = Html.component({
  name: 'DocsDataTableDemo',
  props: Schema.Struct({ kind: Schema.String, idPrefix: Schema.String }),
  model: Schema.Struct({
    rows: Schema.Array(Payment),
    state: DataTableState,
    draft: Schema.NullOr(AmountDraft),
  }),
  message: Message,
}).make({
  init: ({ props }) => ({
    rows: ['sortable', 'filter', 'rtl'].includes(props.kind)
      ? rows.slice(0, 6)
      : rows,
    state: initDataTable(props.kind === 'pagination' ? 4 : 5),
    draft: null,
  }),
  update: {
    Changed: ($, { state }) => $.evolve({ state }),
    Deleted: ($, { keys }) =>
      $.evolve({
        rows: removeRowsByKeys($.model.rows, config, keys),
        state: {
          ...$.model.state,
          page: 0,
          selectedRowKeys: $.model.state.selectedRowKeys.filter(
            key => !keys.includes(key),
          ),
          anchorKey: null,
        },
      }),
    ValueApplied: ($, { keys, column, value }) =>
      $.evolve({
        rows: applyBulkValue($.model.rows, config, keys, column, value),
      }),
    ExportRequested: ($, { keys }) =>
      $.run(
        downloadRowsCsv(
          $.model.rows.filter(row => keys.includes(row.id)),
          config,
          'payments.csv',
        ).pipe(Command.asNoop),
      ),
    Edited: ($, { key }) => {
      const row = $.model.rows.find(row => row.id === key)
      return row === undefined
        ? $
        : $.evolve({
            draft: { key, value: row.amount.toFixed(2), invalid: false },
          })
    },
    DraftedAmount: ($, { value }) =>
      $.model.draft === null
        ? $
        : $.evolve({ draft: { ...$.model.draft, value, invalid: false } }),
    DismissedAmount: $ => $.evolve({ draft: null }),
    SubmittedAmount: $ => {
      const draft = $.model.draft
      if (draft === null) return $
      const amount = paymentAmount(draft.value)
      return Number.isFinite(amount)
        ? $.evolve({
            rows: $.model.rows.map(row =>
              row.id === draft.key ? { ...row, amount } : row,
            ),
            draft: null,
          })
        : $.evolve({ draft: { ...draft, invalid: true } })
    },
  },
  view: (h, model) => {
    const kind = h.props.kind
    const styled = kind === 'styling'
    const faceted = [
      'faceted',
      'actions',
      'bulk',
      'pagination',
      'styling',
    ].includes(kind)
    const rtl = kind === 'rtl'
    const filter = kind === 'filter' || rtl
    const serverPage =
      kind === 'server'
        ? projectDataTable({ rows: model.rows, state: model.state, config })
        : undefined
    const [status, email, amount] = columns
    const rowMenu = kind === 'actions' || kind === 'bulk'
    const table = DataTable(h, {
      id: `${h.props.idPrefix}-${kind}`,
      ariaLabel: rtl ? 'المدفوعات' : 'Payments',
      rows: serverPage?.rows ?? model.rows,
      rowKey,
      columns: [
        {
          ...status,
          header: rtl ? 'الحالة' : status.header,
          filterVariant: 'options' as const,
          options: statusOptions,
          cell: (row: Payment) =>
            styled
              ? h.span
                  .class(
                    'inline-flex rounded-full border px-2 py-0.5 text-xs font-medium',
                  )
                  .children(row.status)
              : row.status,
        },
        {
          ...email,
          header: rtl ? 'البريد الإلكتروني' : email.header,
          cell: email.get,
        },
        {
          ...amount,
          header: rtl ? 'المبلغ' : amount.header,
          filterVariant: 'range' as const,
          align: 'right',
          cell: (row: Payment) => `$${row.amount.toFixed(2)}`,
        },
      ],
      ...(faceted
        ? { variant: 'faceted' as const, searchColumnKey: 'email' }
        : {}),
      props: { state: model.state },
      ...(serverPage === undefined
        ? {}
        : { mode: 'server' as const, rowCount: serverPage.filteredRowCount }),
      enableRowSelection: true,
      enableColumnVisibility: true,
      rowMenu,
      ...(filter
        ? {
            filterText: (row: Payment) => `${row.status} ${row.email}`,
            searchPlaceholder: rtl ? 'بحث في المدفوعات...' : 'Filter payments…',
          }
        : {}),
      pageSizeOptions: kind === 'pagination' ? [4, 8, 16] : [5, 10, 20],
      ...(rtl ? { direction: 'rtl' as const } : {}),
      ...(kind === 'actions' || kind === 'bulk'
        ? {
            valueMenu: {
              key: 'status',
              header: 'Set status',
              options: statusOptions,
              get: (row: Payment) => row.status,
            },
            deleteItemLabel: 'payment',
          }
        : {}),
      onEmit: event => event,
    })
    if (!rowMenu) return table
    const draft = model.draft
    const editorId = `${h.props.idPrefix}-amount`
    const editedRow = model.rows.find(row => row.id === draft?.key)
    return h.div.class('w-full min-w-0').children(
      table,
      Dialog(h, {
        key: 'edit-amount',
        title: 'Edit payment amount',
        ...(editedRow === undefined ? {} : { description: editedRow.email }),
        trigger: h.button.attr('hidden', ''),
        props: { open: draft !== null },
        onEmit: {
          Opened: () => undefined,
          Closed: () => EditorMessage.DismissedAmount(),
        },
        content:
          draft === null
            ? undefined
            : h.form
                .class('grid gap-3')
                .on('submit', EditorMessage.SubmittedAmount(), {
                  preventDefault: true,
                })
                .children(
                  Input(h, {
                    id: editorId,
                    label: 'Amount (USD)',
                    element: h.input.attrs({
                      inputmode: 'decimal',
                      autofocus: '',
                      'aria-describedby': draft.invalid
                        ? `${editorId}-error`
                        : undefined,
                    }),
                    props: { value: draft.value },
                    invalid: draft.invalid,
                    onUpdate: ({ value }) =>
                      EditorMessage.DraftedAmount({ value }),
                  }),
                  draft.invalid
                    ? h.p
                        .class('text-sm text-destructive')
                        .attrs({ id: `${editorId}-error`, role: 'alert' })
                        .children(
                          'Enter a non-negative amount with up to two decimal places.',
                        )
                    : undefined,
                  h.div.class('flex justify-end gap-2').children(
                    Button(h, {
                      variant: 'outline',
                      onPress: EditorMessage.DismissedAmount(),
                    }).children('Cancel'),
                    Button(h, { type: 'submit' }).children('Save amount'),
                  ),
                ),
      }),
    )
  },
})
const view =
  (kind: string): DocsExampleImplementation['view'] =>
  (h: Html.H<DocsMessage>, context) =>
    DataTableDemo(h, {
      key: `${context.idPrefix}-${kind}`,
      props: { kind, idPrefix: context.idPrefix },
    }) as never
const source = (kind: string) => {
  const editable = kind === 'actions' || kind === 'bulk'
  return exampleApplicationSource({
    imports: `import { Command${editable ? ', UiSchema' : ''} } from '@effect/ui'
import { ${editable ? 'Button, DataTable, Dialog, Input' : 'DataTable'} } from '@/ui/effect/ui'
import {
  applyBulkValue, DataTableEvents, DataTableState, downloadRowsCsv,
  initDataTable, projectDataTable, removeRowsByKeys,
} from '@/ui/effect/behaviors/data-table'`,
    state: {
      declarations: `const Payment = Schema.Struct({
  id: Schema.String, status: Schema.String, email: Schema.String, amount: Schema.Number,
})
type Payment = typeof Payment.Type
const rows: readonly Payment[] = ${JSON.stringify(
        ['sortable', 'filter', 'rtl'].includes(kind) ? rows.slice(0, 6) : rows,
        null,
        2,
      )}
const statusOptions = ${JSON.stringify(statusOptions, null, 2)}
const columns = [
  {
    key: 'status',
    header: '${kind === 'rtl' ? 'الحالة' : 'Status'}',
    get: (row: Payment) => row.status,
    sortValue: (row: Payment) => row.status,
    set: (row: Payment, status: string) => ({ ...row, status }),
  },
  {
    key: 'email',
    header: '${kind === 'rtl' ? 'البريد الإلكتروني' : 'Email'}',
    get: (row: Payment) => row.email,
    sortValue: (row: Payment) => row.email,
  },
  {
    key: 'amount',
    header: '${kind === 'rtl' ? 'المبلغ' : 'Amount'}',
    get: (row: Payment) => String(row.amount),
    getNumber: (row: Payment) => row.amount,
    sortValue: (row: Payment) => row.amount,
  },
] as const
const config = { columns, rowKey: (row: Payment) => row.id }${
        editable
          ? `
const AmountDraft = Schema.Struct({ key: Schema.String, value: Schema.String, invalid: Schema.Boolean })
const EditorMessage = UiSchema.TaggedEnum({ DraftedAmount: { value: Schema.String }, SubmittedAmount: {}, DismissedAmount: {} })
const Message = Schema.Union([DataTableEvents, EditorMessage])`
          : ''
      }`,
      model: `Schema.Struct({ rows: Schema.Array(Payment), state: DataTableState${editable ? ', draft: Schema.NullOr(AmountDraft)' : ''} })`,
      message: editable ? 'Message' : 'DataTableEvents',
      init: `() => ({ rows, state: initDataTable(${kind === 'pagination' ? 4 : 5})${editable ? ', draft: null' : ''} })`,
      update: `{
    Changed: ($, { state }) => $.evolve({ state }),
    Deleted: ($, { keys }) => $.evolve({
      rows: removeRowsByKeys($.model.rows, config, keys),
      state: {
        ...$.model.state,
        page: 0,
        selectedRowKeys: $.model.state.selectedRowKeys.filter(key => !keys.includes(key)),
        anchorKey: null,
      },
    }),
    ValueApplied: ($, { keys, column, value }) => $.evolve({
      rows: applyBulkValue($.model.rows, config, keys, column, value),
    }),
    ExportRequested: ($, { keys }) => $.run(
      downloadRowsCsv($.model.rows.filter(row => keys.includes(row.id)), config, 'payments.csv').pipe(Command.asNoop),
    ),
    ${
      editable
        ? `Edited: ($, { key }) => {
      const row = $.model.rows.find(row => row.id === key)
      return row === undefined ? $ : $.evolve({ draft: { key, value: row.amount.toFixed(2), invalid: false } })
    },
    DraftedAmount: ($, { value }) => $.model.draft === null ? $ : $.evolve({ draft: { ...$.model.draft, value, invalid: false } }),
    DismissedAmount: $ => $.evolve({ draft: null }),
    SubmittedAmount: $ => {
      const draft = $.model.draft
      if (draft === null) return $
      const value = draft.value.trim()
      const amount = /^(?:\\d+(?:\\.\\d{0,2})?|\\.\\d{1,2})$/u.test(value) ? Number(value) : NaN
      return Number.isFinite(amount)
        ? $.evolve({ rows: $.model.rows.map(row => row.id === draft.key ? { ...row, amount } : row), draft: null })
        : $.evolve({ draft: { ...draft, invalid: true } })
    },`
        : 'Edited: $ => $,'
    }
  }`,
    },
    body: `(() => {
  const serverPage = ${kind === 'server'}
    ? projectDataTable({ rows: model.rows, state: model.state, config })
    : undefined
  const [status, email, amount] = columns
  ${editable ? 'const table =' : 'return'} DataTable(h, {
    id: 'payments',
    ariaLabel: '${kind === 'rtl' ? 'المدفوعات' : 'Payments'}',
    rows: serverPage?.rows ?? model.rows,
    rowKey: config.rowKey,
    columns: [
      {
        ...status,
        filterVariant: 'options',
        options: statusOptions,
        cell: row => ${kind === 'styling' ? "h.span.class('inline-flex rounded-full border px-2 py-0.5 text-xs font-medium').children(row.status)" : 'row.status'},
      },
      { ...email, cell: email.get },
      {
        ...amount,
        align: 'right',
        filterVariant: 'range',
        cell: row => '$' + row.amount.toFixed(2),
      },
    ],
    props: { state: model.state },
    ...(serverPage ? { mode: 'server' as const, rowCount: serverPage.filteredRowCount } : {}),
    ${['faceted', 'actions', 'bulk', 'pagination', 'styling'].includes(kind) ? "variant: 'faceted', searchColumnKey: 'email'," : ''}
    ${kind === 'rtl' ? "direction: 'rtl'," : ''}
    ${
      kind === 'filter' || kind === 'rtl'
        ? `filterText: row => row.status + ' ' + row.email,
    searchPlaceholder: '${kind === 'rtl' ? 'بحث في المدفوعات...' : 'Filter payments…'}',`
        : ''
    }
    enableRowSelection: true,
    enableColumnVisibility: true,
    rowMenu: ${kind === 'actions' || kind === 'bulk'},
    ${
      kind === 'actions' || kind === 'bulk'
        ? `valueMenu: {
      key: 'status', header: 'Set status', options: statusOptions, get: status.get,
    },
    deleteItemLabel: 'payment',`
        : ''
    }
    pageSizeOptions: ${kind === 'pagination' ? '[4, 8, 16]' : '[5, 10, 20]'},
    onEmit: event => event,
  })${
    editable
      ? `
  const draft = model.draft
  return h.div.class('w-full').children(table, Dialog(h, {
    key: 'edit-amount',
    title: 'Edit payment amount',
    trigger: h.button.attr('hidden', ''),
    props: { open: draft !== null },
    onEmit: { Opened: () => undefined, Closed: () => EditorMessage.DismissedAmount() },
    content: draft === null ? undefined : h.form.class('grid gap-3')
      .on('submit', EditorMessage.SubmittedAmount(), { preventDefault: true })
      .children(
        Input(h, {
          id: 'payment-amount', label: 'Amount (USD)', invalid: draft.invalid,
          element: h.input.attrs({ inputmode: 'decimal', autofocus: '', 'aria-describedby': draft.invalid ? 'amount-error' : undefined }),
          props: { value: draft.value },
          onUpdate: ({ value }) => EditorMessage.DraftedAmount({ value }),
        }),
        draft.invalid ? h.p.attrs({ id: 'amount-error', role: 'alert' }).children('Enter a non-negative amount with up to two decimal places.') : undefined,
        Button(h, { variant: 'outline', onPress: EditorMessage.DismissedAmount() }).children('Cancel'),
        Button(h, { type: 'submit' }).children('Save amount'),
      ),
  }))`
      : ''
  }
})()`,
  })
}
export const componentDocs = defineComponentDocs({
  usage: `import { DataTable } from '@/ui/effect/ui'\n\nDataTable(h, { rows, rowKey, columns, onEmit })`,
  examples: [
    {
      title: 'Sortable payments',
      view: view('sortable'),
      source: source('sortable'),
    },
    {
      title: 'Filter and paginate',
      view: view('filter'),
      source: source('filter'),
    },
    {
      title: 'Server-owned query',
      view: view('server'),
      source: source('server'),
    },
    { title: 'RTL', view: view('rtl'), source: source('rtl') },
    {
      title: 'Faceted filters',
      view: view('faceted'),
      source: source('faceted'),
    },
    {
      title: 'Row action menu',
      view: view('actions'),
      source: source('actions'),
    },
    { title: 'Bulk actions', view: view('bulk'), source: source('bulk') },
    {
      title: 'Pagination',
      view: view('pagination'),
      source: source('pagination'),
    },
    { title: 'Cell styling', view: view('styling'), source: source('styling') },
  ],
})
