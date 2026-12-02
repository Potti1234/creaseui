import { UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import { Button, Calendar, RangeCalendar, TimeInput } from '#components'
import {
  FA_DAY_NAMES,
  FA_MONTH_NAMES,
  faDigits,
  isoDateToJalali,
  jalaliMonthCells,
  jalaliToIsoDate,
  type JalaliDate,
} from '../../behaviors/jalali'
import { calendarClasses } from '../../ui/calendar'
import {
  defineComponentDocs,
  type DocsExampleImplementation,
  type DocsMessage,
} from '../types'
import { exampleApplicationSource } from './source'

const today = '2026-07-28'
const initialRange = { start: '2026-07-14', end: '2026-07-20' }
const timeFields = [
  { field: 'startTime', label: 'Start Time' },
  { field: 'endTime', label: 'End Time' },
] as const
const Message = UiSchema.TaggedEnum({
  PickedDate: { value: Schema.NullOr(Schema.String) },
  PickedRange: {
    value: Schema.NullOr(
      Schema.Struct({
        start: Schema.String,
        end: Schema.String,
      }),
    ),
  },
  PickedPreset: { days: Schema.Number },
  PickedTime: {
    field: Schema.Literals(['startTime', 'endTime']),
    value: Schema.NullOr(Schema.String),
  },
})
const shift = (days: number) => {
  const date = new Date(`${today}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}
const CalendarDemo = Html.component({
  name: 'DocsCalendarDemo',
  props: Schema.Struct({ kind: Schema.String, idPrefix: Schema.String }),
  model: Schema.Struct({
    date: Schema.NullOr(Schema.String),
    range: Schema.NullOr(
      Schema.Struct({
        start: Schema.String,
        end: Schema.String,
      }),
    ),
    startTime: Schema.NullOr(Schema.String),
    endTime: Schema.NullOr(Schema.String),
  }),
  message: Message,
}).make({
  init: () => ({
    date: '2026-07-18',
    range: initialRange,
    startTime: '10:30',
    endTime: '12:30',
  }),
  update: {
    PickedDate: ($, { value }) => $.evolve({ date: value }),
    PickedRange: ($, { value }) => $.evolve({ range: value }),
    PickedPreset: ($, { days }) => $.evolve({ date: shift(days) }),
    PickedTime: ($, { field, value }) => $.evolve({ [field]: value }),
  },
  view: (h, model) => {
    const kind = h.props.kind
    const single = (className?: string) =>
      Calendar(
        h,
        {
          key: `single-${kind}`,
          props: {
            today,
            value: model.date,
            locale: kind === 'rtl' ? 'de-DE' : 'en-US',
            ...(kind === 'booked'
              ? {
                  disabledDates: [
                    '2026-07-03',
                    '2026-07-12',
                    '2026-07-13',
                    '2026-07-14',
                    '2026-07-15',
                  ],
                }
              : {}),
          },
          ...(className === undefined ? {} : { className }),
          captionLayout: kind === 'selector' ? 'dropdown' : undefined,
          weekNumbers: kind === 'weeks',
          cellSize: kind === 'roomy' ? '2.5rem' : undefined,
          direction: kind === 'rtl' ? 'rtl' : undefined,
          onEmit: {
            Picked: ({ date }) =>
              Message.PickedDate({ value: String(date).slice(0, 10) }),
          },
        },
        kind === 'presets' || kind === 'time'
          ? {
              ...calendarClasses,
              root: calendarClasses.root.replace('p-3', 'p-0'),
            }
          : undefined,
      )
    switch (kind) {
      case 'range':
        return RangeCalendar(h, {
          key: 'range',
          props: { today, value: model.range, locale: 'en-US' },
          onEmit: {
            Picked: ({ start, end }) =>
              Message.PickedRange({
                value: {
                  start: String(start).slice(0, 10),
                  end: String(end).slice(0, 10),
                },
              }),
          },
        })
      case 'presets':
        return h.div
          .class(
            kind === 'presets' || kind === 'time'
              ? 'flex w-fit flex-col gap-4 overflow-hidden rounded-xl border bg-card py-4 shadow-sm'
              : 'w-fit overflow-hidden rounded-lg border bg-background',
          )
          .style(kind === 'presets' ? { width: '300px' } : {})
          .children(
            single(
              kind === 'presets' ? 'border-0 calendar-presets' : 'border-0',
            ),
            h.div.class('flex flex-wrap gap-2 border-t px-4 pt-4').children(
              [
                ['Today', 0],
                ['Tomorrow', 1],
                ['In 3 days', 3],
                ['In a week', 7],
                ['In 2 weeks', 14],
              ].map(([label, days]) =>
                Button(h, {
                  variant: 'outline',
                  size: 'sm',
                  className: 'flex-1',
                })
                  .on('click', () =>
                    Message.PickedPreset({ days: days as number }),
                  )
                  .children(label as string),
              ),
            ),
          )
      case 'time':
        return h.div
          .class(
            'flex w-fit flex-col gap-4 overflow-hidden rounded-xl border bg-card py-4 shadow-sm',
          )
          .children(
            h.div.class('px-4').children(single('border-0')),
            h.div.class('flex flex-col gap-7 border-t px-4 pt-4').children(
              timeFields.map(({ field, label }) =>
                TimeInput(h, {
                  id: `${h.props.idPrefix}-${field}`,
                  label,
                  presentation: 'select',
                  props: { value: model[field], hourFormat: '24h' },
                  onCommit: value => Message.PickedTime({ field, value }),
                }),
              ),
            ),
          )
      default:
        return single(
          kind === 'booked' || kind === 'weeks' || kind === 'rtl'
            ? ''
            : undefined,
        )
    }
  },
})

/* The styled Calendar's grid is Gregorian, so the Persian example builds a
   Jalali month from the conversion helpers, as the Foldkit docs do. */
const JalaliDay = Schema.Struct({
  year: Schema.Number,
  month: Schema.Number,
  day: Schema.Number,
})
const JalaliMessage = UiSchema.TaggedEnum({
  PickedDay: JalaliDay.fields,
  MovedMonth: { delta: Schema.Number },
})
const jalaliToday = isoDateToJalali(today)
const sameJalaliDay = (a: JalaliDate, b: JalaliDate | null) =>
  b !== null && a.year === b.year && a.month === b.month && a.day === b.day
const persianDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  timeZone: 'UTC',
  dateStyle: 'full',
})
export const JalaliCalendarDemo = Html.component({
  name: 'DocsJalaliCalendarDemo',
  model: Schema.Struct({
    year: Schema.Number,
    month: Schema.Number,
    selected: Schema.NullOr(JalaliDay),
  }),
  message: JalaliMessage,
}).make({
  init: () => ({
    year: 1404,
    month: 3,
    selected: { year: 1404, month: 3, day: 22 },
  }),
  update: {
    PickedDay: ($, { year, month, day }) =>
      $.evolve({ selected: { year, month, day } }),
    MovedMonth: ($, { delta }) => {
      const index = $.model.year * 12 + $.model.month - 1 + delta
      return $.evolve({ year: Math.floor(index / 12), month: (index % 12) + 1 })
    },
  },
  view: (h, model) => {
    const cells = jalaliMonthCells(model.year, model.month)
    const title = `${FA_MONTH_NAMES[model.month - 1] ?? ''} ${faDigits(model.year)}`
    return h.div
      .class(calendarClasses.root)
      .attrs({ 'data-slot': 'calendar', dir: 'rtl', lang: 'fa' })
      .children(
        h.div.class(calendarClasses.header).children(
          h.button
            .class(calendarClasses.navigation)
            .attrs({ type: 'button', 'aria-label': 'ماه قبل' })
            .on('click', JalaliMessage.MovedMonth({ delta: -1 }))
            .children('›'),
          h.h2
            .class(calendarClasses.month)
            .attr('aria-live', 'polite')
            .children(title),
          h.button
            .class(calendarClasses.navigation)
            .attrs({ type: 'button', 'aria-label': 'ماه بعد' })
            .on('click', JalaliMessage.MovedMonth({ delta: 1 }))
            .children('‹'),
        ),
        h.table
          .class(calendarClasses.table)
          .attrs({ role: 'grid', 'aria-label': title })
          .children(
            h.thead.children(
              h.tr.children(
                FA_DAY_NAMES.map((name, index) =>
                  h.th
                    .key(String(index))
                    .class(calendarClasses.weekday)
                    .attr('scope', 'col')
                    .children(name),
                ),
              ),
            ),
            h.tbody.children(
              Array.from({ length: cells.length / 7 }, (_, week) =>
                h.tr.key(String(week)).children(
                  cells.slice(week * 7, week * 7 + 7).map(cell => {
                    const iso = jalaliToIsoDate(cell)
                    const selected = sameJalaliDay(cell, model.selected)
                    const isToday = sameJalaliDay(cell, jalaliToday)
                    return h.td
                      .key(iso)
                      .class(calendarClasses.cell)
                      .attrs({
                        role: 'gridcell',
                        'aria-selected': selected ? 'true' : 'false',
                      })
                      .children(
                        h.button
                          .class(calendarClasses.day)
                          .attrs({
                            type: 'button',
                            'aria-label': persianDate.format(
                              new Date(`${iso}T00:00:00Z`),
                            ),
                            'aria-current': isToday ? 'date' : undefined,
                            'data-date': iso,
                            'data-selected': selected ? '' : undefined,
                            'data-today': isToday ? '' : undefined,
                            'data-outside-month': cell.inMonth ? undefined : '',
                          })
                          .on(
                            'click',
                            JalaliMessage.PickedDay({
                              year: cell.year,
                              month: cell.month,
                              day: cell.day,
                            }),
                          )
                          .children(faDigits(cell.day)),
                      )
                  }),
                ),
              ),
            ),
          ),
      )
  },
})

const view =
  (kind: string): DocsExampleImplementation['view'] =>
  (h: Html.H<DocsMessage>, context) =>
    h.div.attrs({ dir: kind === 'rtl' ? 'rtl' : undefined }).children(
      kind === 'jalali'
        ? (JalaliCalendarDemo(h, {
            key: `${context.idPrefix}-${kind}`,
          }) as never)
        : (CalendarDemo(h, {
            key: `${context.idPrefix}-${kind}`,
            props: { kind, idPrefix: context.idPrefix },
          }) as never),
    )
const source = exampleApplicationSource({
  imports: `import { Calendar } from '@/ui/effect/ui'`,
  body: `Calendar(h, {
  props: { today, value: model.date, locale: 'en-US' },
  onEmit: {
    Picked: ({ date }) => PickedDate({ value: date }),
    RequestedMonth: () => undefined,
  },
})`,
})
const cellSizeSource = exampleApplicationSource({
  imports: `import { Calendar } from '@/ui/effect/ui'`,
  body: `Calendar(h, {
  props: { today, value: model.date, locale: 'en-US' },
  cellSize: '2.5rem',
  onEmit: { Picked: ({ date }) => PickedDate({ value: date }) },
})`,
})
const jalaliSource = exampleApplicationSource({
  imports: `import { UiSchema } from 'effect/ui'
import {
  FA_DAY_NAMES,
  FA_MONTH_NAMES,
  faDigits,
  jalaliMonthCells,
  jalaliToIsoDate,
} from '@/ui/effect/behaviors/jalali'
import { calendarClasses as c } from '@/ui/effect/ui/calendar'`,
  state: {
    declarations: `// The styled Calendar grid is Gregorian; build the Jalali month directly.
const Day = Schema.Struct({ year: Schema.Number, month: Schema.Number, day: Schema.Number })
const Message = UiSchema.TaggedEnum({
  PickedDay: Day.fields,
  MovedMonth: { delta: Schema.Number },
})`,
    model:
      'Schema.Struct({ year: Schema.Number, month: Schema.Number, selected: Schema.NullOr(Day) })',
    message: 'Message',
    init: `() => ({ year: 1404, month: 3, selected: { year: 1404, month: 3, day: 22 } })`,
    update: `{
    PickedDay: ($, { year, month, day }) => $.evolve({ selected: { year, month, day } }),
    MovedMonth: ($, { delta }) => {
      const index = $.model.year * 12 + $.model.month - 1 + delta
      return $.evolve({ year: Math.floor(index / 12), month: (index % 12) + 1 })
    },
  }`,
  },
  body: `h.div.class(c.root).attrs({ dir: 'rtl', lang: 'fa' }).children(
  h.div.class(c.header).children(
    h.button.class(c.navigation).attr('aria-label', 'ماه قبل')
      .on('click', Message.MovedMonth({ delta: -1 })).children('›'),
    h.h2.class(c.month).children(
      \`\${FA_MONTH_NAMES[model.month - 1]} \${faDigits(model.year)}\`,
    ),
    h.button.class(c.navigation).attr('aria-label', 'ماه بعد')
      .on('click', Message.MovedMonth({ delta: 1 })).children('‹'),
  ),
  h.table.class(c.table).attr('role', 'grid').children(
    h.thead.children(h.tr.children(FA_DAY_NAMES.map(name => h.th.class(c.weekday).children(name)))),
    h.tbody.children(
      Array.from({ length: 6 }, (_, week) =>
        h.tr.children(
          jalaliMonthCells(model.year, model.month)
            .slice(week * 7, week * 7 + 7)
            .map(cell => {
              const { selected } = model
              const isSelected =
                selected !== null && selected.year === cell.year &&
                selected.month === cell.month && selected.day === cell.day
              return h.td.key(jalaliToIsoDate(cell)).class(c.cell).children(
                h.button.class(c.day).attrs({
                  type: 'button',
                  'data-selected': isSelected ? '' : undefined,
                  'data-outside-month': cell.inMonth ? undefined : '',
                })
                  .on('click', Message.PickedDay({ year: cell.year, month: cell.month, day: cell.day }))
                  .children(faDigits(cell.day)),
              )
            }),
        ),
      ),
    ),
  ),
)`,
})
const timeSource = exampleApplicationSource({
  imports: `import { UiSchema } from 'effect/ui'
import { Calendar, TimeInput } from '@/ui/effect/ui'`,
  state: {
    declarations: `const Value = Schema.NullOr(Schema.String)
const Message = UiSchema.TaggedEnum({
  PickedDate: { value: Value },
  PickedTime: { field: Schema.Literals(['startTime', 'endTime']), value: Value },
})`,
    model: 'Schema.Struct({ date: Value, startTime: Value, endTime: Value })',
    message: 'Message',
    init: `() => ({ date: '2026-07-18', startTime: '10:30', endTime: '12:30' })`,
    update: `{
    PickedDate: ($, { value }) => $.evolve({ date: value }),
    PickedTime: ($, { field, value }) => $.evolve({ [field]: value }),
  }`,
  },
  body: `h.div.class('grid gap-4').children(
  Calendar(h, {
    props: { today: '2026-07-28', value: model.date, locale: 'en-US' },
    onEmit: { Picked: ({ date }) => Message.PickedDate({ value: date }) },
  }),
  (['startTime', 'endTime'] as const).map(field =>
    TimeInput(h, {
      id: field,
      label: field === 'startTime' ? 'Start Time' : 'End Time',
      presentation: 'select',
      props: { value: model[field], hourFormat: '24h' },
      onCommit: value => Message.PickedTime({ field, value }),
    }),
  ),
)`,
})
export const componentDocs = defineComponentDocs({
  usage: `import { Calendar } from '@/ui/effect/ui'\n\nCalendar(h, { props: { today, value }, onEmit })`,
  examples: [
    { title: 'Demo', view: view('basic'), source },
    {
      title: 'Persian / Hijri / Jalali Calendar',
      view: view('jalali'),
      source: jalaliSource,
    },
    { title: 'Basic', view: view('basic'), source },
    { title: 'Range Calendar', view: view('range'), source },
    { title: 'Month and Year Selector', view: view('selector'), source },
    { title: 'Presets', view: view('presets'), source },
    { title: 'Date and Time Picker', view: view('time'), source: timeSource },
    { title: 'Booked dates', view: view('booked'), source },
    {
      title: 'Custom Cell Size',
      view: view('roomy'),
      source: cellSizeSource,
    },
    { title: 'Week Numbers', view: view('weeks'), source },
    { title: 'RTL', view: view('rtl'), source },
  ],
})
