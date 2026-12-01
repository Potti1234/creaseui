import { UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import { Badge, Button, DataGrid, DataTable, Icon } from '#components'
import {
  generatePeople,
  generateTasks,
  personDataGridConfig,
  taskDataTableConfig,
  type Task,
} from '../../../../src/lib/tablecn-data'
import { DataTableState, initDataTable } from '../../behaviors/data-table'
import { hasIcon } from '../../behaviors/icon'

const tasks = generateTasks(80)
const people = generatePeople(500)
const Message = UiSchema.TaggedEnum({
  Changed: { state: DataTableState },
  ToggledDirection: {},
})
type Message = typeof Message.Type

const directionButton = (h: Html.H<Message>, rtl: boolean) =>
  Button(h, {
    variant: 'outline',
    size: 'sm',
    onPress: Message.ToggledDirection(),
  })
    .attrs({
      'aria-label': `Switch to ${rtl ? 'LTR' : 'RTL'} layout`,
      'aria-pressed': rtl ? 'true' : 'false',
    })
    .children(Icon(h, { name: 'languages', size: 'sm' }), rtl ? 'RTL' : 'LTR')

export const BlockTasks = Html.component({
  name: 'BlockTasks',
  model: Schema.Struct({ table: DataTableState, rtl: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ table: initDataTable(10), rtl: false }),
  update: {
    Changed: ($, { state }) => $.evolve({ table: state }),
    ToggledDirection: $ => $.evolve({ rtl: rtl => !rtl }),
  },
  view: (h, model) =>
    h.section
      .class('grid min-w-0 p-3')
      .attr('data-block-demo', 'tasks')
      .children(
        DataTable<Task, Message>(h, {
          key: 'tasks',
          id: 'block-tasks',
          ariaLabel: 'Tasks',
          props: { state: model.table },
          onEmit: event =>
            event._tag === 'Changed'
              ? Message.Changed({ state: event.state })
              : undefined,
          rows: tasks,
          rowKey: taskDataTableConfig.rowKey,
          filterText: task => `${task.code} ${task.title} ${task.label}`,
          searchAriaLabel: 'Search tasks',
          searchPlaceholder: 'Search tasks…',
          enableRowSelection: true,
          enableColumnVisibility: true,
          variant: 'faceted',
          direction: model.rtl ? 'rtl' : 'ltr',
          toolbarContent: [directionButton(h, model.rtl)],
          columns: taskDataTableConfig.columns
            .filter(column => column.id !== 'label')
            .map(({ id, ...column }) => ({
              ...column,
              key: id,
              cell: task => {
                const value = column.get(task)
                if (id === 'title')
                  return h.div
                    .class('flex min-w-64 items-center gap-2')
                    .children(
                      Badge(h, { variant: 'outline', children: [task.label] }),
                      h.span.children(value),
                    )
                const label = column.options?.find(
                  option => option.value === value,
                )?.label
                return label ?? value
              },
            })),
        }),
      ),
})

export const BlockPeople = <Msg>(h: Html.H<Msg>) =>
  h.section
    .class('grid min-w-0 gap-2 p-3')
    .attr('data-block-demo', 'people')
    .children(
      DataGrid(h, {
        key: 'people',
        id: 'block-people',
        label: 'People data grid',
        rows: people,
        rowKey: personDataGridConfig.rowKey,
        createRow: personDataGridConfig.createRow,
        height: 640,
        columns: personDataGridConfig.columns.map(
          ({ iconName, ...column }) => ({
            ...column,
            icon: hasIcon(iconName)
              ? Icon(h, { name: iconName, size: 'sm' })
              : undefined,
          }),
        ),
      }),
    )
