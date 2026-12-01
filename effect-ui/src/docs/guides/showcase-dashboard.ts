import { UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import { Badge, Button, DataTable } from '#components'
import { DataTableState, initDataTable } from '../../behaviors/data-table'

const rows = [
  ['1', 'Cover page', 'Cover page', 'In Process', 18, 'Eddie Lake'],
  [
    '2',
    'Table of contents',
    'Table of contents',
    'Done',
    29,
    'Jamik Tashpulatov',
  ],
  ['3', 'Executive summary', 'Narrative', 'Done', 10, 'Assign reviewer'],
  ['4', 'Technical approach', 'Narrative', 'Done', 27, 'Eddie Lake'],
  ['5', 'Design', 'Narrative', 'In Process', 2, 'Assign reviewer'],
  ['6', 'Capabilities', 'Narrative', 'Not Started', 20, 'Jamik Tashpulatov'],
  ['7', 'Integration plan', 'Narrative', 'In Process', 19, 'Eddie Lake'],
  ['8', 'Appendix', 'Appendix', 'Not Started', 12, 'Assign reviewer'],
] as const
const sections = rows.map(([id, header, type, status, target, reviewer]) => ({
  id,
  header,
  type,
  status,
  target,
  reviewer,
}))

const DocumentView = Schema.Literals([
  'Outline',
  'Past Performance',
  'Key Personnel',
])
const Message = UiSchema.TaggedEnum({
  Changed: { state: DataTableState },
  SelectedView: { view: DocumentView },
})

export const ShowcaseDashboard = Html.component({
  name: 'ShowcaseDashboard',
  model: Schema.Struct({ table: DataTableState, view: DocumentView }),
  message: Message,
}).make({
  init: () => ({ table: initDataTable(10), view: 'Outline' }),
  update: {
    Changed: ($, { state }) => $.evolve({ table: state }),
    SelectedView: ($, { view }) =>
      $.evolve({ view, table: { ...$.model.table, page: 0 } }),
  },
  view: (h, model) => {
    const visible = sections.filter(row =>
      model.view === 'Past Performance'
        ? row.status === 'Done'
        : model.view === 'Key Personnel'
          ? row.reviewer !== 'Assign reviewer'
          : true,
    )
    return h.section
      .class(
        'grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-card-foreground shadow-sm',
      )
      .attr('data-region', 'table')
      .children(
        h.h2.class('text-base font-semibold').children('Document sections'),
        h.div
          .class('flex flex-wrap gap-1')
          .attrs({ role: 'group', 'aria-label': 'Document views' })
          .children(
            DocumentView.literals.map(view =>
              Button(h, {
                variant: view === model.view ? 'secondary' : 'ghost',
                size: 'sm',
                onPress: Message.SelectedView({ view }),
              })
                .attr('aria-pressed', view === model.view ? 'true' : 'false')
                .children(view),
            ),
          ),
        DataTable(h, {
          key: 'document-sections',
          id: 'document-sections',
          ariaLabel: 'Document sections',
          props: { state: model.table },
          onEmit: event =>
            event._tag === 'Changed'
              ? Message.Changed({ state: event.state })
              : undefined,
          rows: visible,
          rowKey: row => row.id,
          filterText: row =>
            `${row.header} ${row.type} ${row.status} ${row.reviewer}`,
          searchPlaceholder: 'Filter sections…',
          searchAriaLabel: 'Filter sections',
          enableColumnVisibility: true,
          enableRowSelection: true,
          pageSizeOptions: [5, 10, 20],
          columns: [
            {
              key: 'header',
              header: 'Header',
              cell: row => row.header,
              sortValue: row => row.header,
            },
            { key: 'type', header: 'Section Type', cell: row => row.type },
            {
              key: 'status',
              header: 'Status',
              cell: row =>
                Badge(h, {
                  children: [row.status],
                  variant: row.status === 'Done' ? 'secondary' : 'outline',
                }),
            },
            {
              key: 'target',
              header: 'Target',
              cell: row => String(row.target),
              sortValue: row => row.target,
            },
            { key: 'reviewer', header: 'Reviewer', cell: row => row.reviewer },
          ],
        }),
      )
  },
})
