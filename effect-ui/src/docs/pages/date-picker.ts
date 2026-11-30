import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { parseDate } from 'chrono-node'
import { Schema } from 'effect'

import {
  DatePicker,
  Icon,
  InputGroup,
  Label,
  Popover,
  RangeCalendar,
  TimeInput,
} from '#components'
import { CalendarDate, CalendarRange } from '../../behaviors/calendar'
import { formatDateText, parseDateText } from '../../behaviors/date-input'
import {
  defineComponentDocs,
  type DocsExampleImplementation,
  type DocsMessage,
} from '../types'
import { exampleApplicationSource } from './source'

const Message = UiSchema.TaggedEnum({
  PickedDate: { value: Schema.NullOr(CalendarDate) },
  PickedRange: CalendarRange.fields,
  ChangedQuery: { value: Schema.String },
  ChangedOpen: { open: Schema.Boolean },
  CommittedTime: { value: Schema.NullOr(Schema.String) },
})
const localDate = (value: Date) =>
  `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`
const parseNaturalDate = (value: string) => {
  const parsed = parseDate(value)
  return parsed === null ? undefined : localDate(parsed)
}
const formatLong = (value: string) =>
  formatDateText(value, 'date_long', 'en-US')

const DatePickerDemo = Html.component({
  name: 'DocsDatePickerDemo',
  props: Schema.Struct({ kind: Schema.String, idPrefix: Schema.String }),
  model: Schema.Struct({
    today: CalendarDate,
    date: Schema.NullOr(CalendarDate),
    range: Schema.NullOr(CalendarRange),
    query: Schema.String,
    open: Schema.Boolean,
    time: Schema.NullOr(Schema.String),
  }),
  message: Message,
}).make({
  init: ({ props }) => {
    const query =
      props.kind === 'natural'
        ? 'In 2 days'
        : props.kind === 'input'
          ? 'June 01, 2025'
          : ''
    return {
      today: localDate(new Date()),
      date:
        props.kind === 'natural'
          ? (parseNaturalDate(query) ?? null)
          : props.kind === 'input'
            ? '2025-06-01'
            : null,
      range:
        props.kind === 'range'
          ? { start: '2026-01-20', end: '2026-02-09' }
          : null,
      query,
      open: false,
      time: '10:30',
    }
  },
  update: {
    PickedDate: ($, { value }) =>
      $.evolve({
        date: value,
        query: value === null ? '' : formatLong(value),
        open: false,
      }),
    PickedRange: ($, { start, end }) => $.evolve({ range: { start, end } }),
    ChangedQuery: ($, { value }) => {
      const date =
        $.props.kind === 'natural'
          ? parseNaturalDate(value)
          : parseDateText(value, 'en-US')
      return $.evolve({
        query: value,
        ...(date === undefined && value.trim() !== ''
          ? {}
          : { date: date ?? null }),
      })
    },
    ChangedOpen: ($, { open }) => $.evolve({ open }),
    CommittedTime: ($, { value }) => $.evolve({ time: value }),
  },
  view: (h, model) => {
    const { kind, idPrefix: prefix } = h.props
    const triggerId = `${prefix}-trigger`
    const rtl = kind === 'rtl'
    const textInput = kind === 'input' || kind === 'natural'
    const picker = (label: string, placeholder: string) =>
      DatePicker(h, {
        key: 'date',
        label,
        placeholder,
        direction: rtl ? 'rtl' : undefined,
        captionLayout: kind === 'dob' ? 'dropdown' : undefined,
        props: {
          ...(textInput ? { open: model.open, triggerId } : {}),
          calendar: {
            today: model.today,
            value: model.date,
            locale: rtl ? 'ar-SA' : 'en-US',
          },
        },
        trigger: display =>
          h.button
            .class(
              textInput
                ? 'grid size-6 place-items-center rounded-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring'
                : 'flex h-8 min-w-32 items-center gap-2 rounded-md border border-input bg-background px-2.5 text-sm shadow-xs outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
            )
            .attr('id', triggerId)
            .children(
              Icon(h, { name: 'calendar', size: 'sm' }),
              textInput ? undefined : display,
            ),
        onEmit: {
          Picked: ({ date }) => Message.PickedDate({ value: date }),
          OpenChanged: ({ open }) =>
            textInput ? Message.ChangedOpen({ open }) : undefined,
        },
      })
    if (kind === 'range') {
      const display =
        model.range === null
          ? 'Pick a date'
          : `${formatDateText(model.range.start, 'date', 'en-US')} - ${formatDateText(model.range.end, 'date', 'en-US')}`
      return h.div.class('grid w-60 max-w-full gap-2').children(
        Label(h, { for: triggerId }).children('Date Picker Range'),
        Popover(h, {
          key: 'range-popup',
          ariaLabel: 'Date Picker Range',
          className: 'p-0!',
          props: { align: 'start' },
          trigger: h.button
            .class(
              'flex h-8 w-full items-center gap-2 rounded-md border border-input bg-background px-2.5 text-sm shadow-xs outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
            )
            .attr('id', triggerId)
            .children(Icon(h, { name: 'calendar', size: 'sm' }), display),
          content: RangeCalendar(h, {
            key: 'range-calendar',
            props: {
              today: model.today,
              initialMonth: '2026-01-20',
              value: model.range,
            },
            onEmit: {
              Picked: ({ start, end }) => Message.PickedRange({ start, end }),
            },
          }),
        }),
      )
    }
    if (textInput) {
      const natural = kind === 'natural'
      const id = `${prefix}-input`
      return h.div
        .class(natural ? 'grid w-full max-w-xs gap-2' : 'grid w-48 gap-2')
        .children(
          Label(h, { for: id }).children(
            natural ? 'Schedule Date' : 'Subscription Date',
          ),
          InputGroup(h, {
            control: group =>
              group.input(
                h.input
                  .attrs({
                    id,
                    placeholder: natural
                      ? 'Tomorrow or next week'
                      : 'June 01, 2025',
                  })
                  .value(model.query)
                  .on('input', ({ value }) => Message.ChangedQuery({ value }))
                  .on('keydown', ({ key }) =>
                    key === 'ArrowDown'
                      ? Message.ChangedOpen({ open: true })
                      : undefined,
                  ),
              ),
            addOns: { 'inline-end': picker('Select date', 'Select date') },
          }),
        )
    }
    if (kind === 'time')
      return h.div.class('flex flex-wrap items-end gap-3').children(
        h.div
          .class('grid gap-2')
          .children(
            Label(h, { for: triggerId }).children('Date'),
            picker('Date', 'Select date'),
          ),
        TimeInput(h, {
          id: `${prefix}-time`,
          label: 'Time',
          presentation: 'select',
          props: { hourFormat: '24h', value: model.time },
          onCommit: value => Message.CommittedTime({ value }),
        }),
      )
    const label =
      kind === 'dob'
        ? 'Date of birth'
        : kind === 'rtl'
          ? 'اختر تاريخًا'
          : 'Pick a date'
    const content = picker(label, label)
    return kind === 'demo' || rtl
      ? content
      : h.div
          .class('grid gap-2')
          .children(
            Label(h, { for: triggerId }).children(
              kind === 'dob' ? 'Date of birth' : 'Date',
            ),
            content,
          )
  },
})
const view =
  (kind: string): DocsExampleImplementation['view'] =>
  (h: Html.H<DocsMessage>, context) =>
    DatePickerDemo(h, {
      key: `${context.idPrefix}-${kind}`,
      props: { kind, idPrefix: context.idPrefix },
    }) as never
const datePickerSource = `DatePicker(h, {
  key: 'date',
  label: 'Date',
  placeholder: 'Pick a date',
  props: {
    calendar: { today, value: model.date, locale: 'en-US' },
  },
  onEmit: {
    Picked: ({ date }) => Message.Picked({ value: date }),
    OpenChanged: () => undefined,
  },
})`
const source = exampleApplicationSource({
  imports: `import { UiSchema } from '@effect/ui'
import { DatePicker } from '@/ui/effect/ui'`,
  state: {
    declarations: `const today = new Date().toISOString().slice(0, 10)
const Message = UiSchema.TaggedEnum({ Picked: { value: Schema.NullOr(Schema.String) } })`,
    model: 'Schema.Struct({ date: Schema.NullOr(Schema.String) })',
    message: 'Message',
    init: '() => ({ date: null })',
    update: '{ Picked: ($, { value }) => $.evolve({ date: value }) }',
  },
  body: datePickerSource,
})
const timeSource = exampleApplicationSource({
  imports: `import { UiSchema } from '@effect/ui'
import { DatePicker, TimeInput } from '@/ui/effect/ui'`,
  state: {
    declarations: `const today = new Date().toISOString().slice(0, 10)
const Value = Schema.NullOr(Schema.String)
const Message = UiSchema.TaggedEnum({
  Picked: { value: Value },
  CommittedTime: { value: Value },
})`,
    model: 'Schema.Struct({ date: Value, time: Value })',
    message: 'Message',
    init: `() => ({ date: null, time: '10:30' })`,
    update: `{
    Picked: ($, { value }) => $.evolve({ date: value }),
    CommittedTime: ($, { value }) => $.evolve({ time: value }),
  }`,
  },
  body: `h.div.class('flex flex-wrap items-end gap-3').children(
  ${datePickerSource},
  TimeInput(h, {
    id: 'time',
    label: 'Time',
    presentation: 'select',
    props: { value: model.time, hourFormat: '24h' },
    onCommit: value => Message.CommittedTime({ value }),
  }),
)`,
})
export const componentDocs = defineComponentDocs({
  usage: `import { DatePicker } from '@/ui/effect/ui'\n\nDatePicker(h, { key, label, props: { calendar }, onEmit })`,
  examples: [
    { title: 'Pick a date', view: view('demo'), source },
    { title: 'Basic', view: view('basic'), source },
    { title: 'Range Picker', view: view('range'), source },
    { title: 'Date of Birth', view: view('dob'), source },
    { title: 'Input', view: view('input'), source },
    { title: 'Time Picker', view: view('time'), source: timeSource },
    { title: 'Natural Language Picker', view: view('natural'), source },
    { title: 'RTL', view: view('rtl'), source },
  ],
})
