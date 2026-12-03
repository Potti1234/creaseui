import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { View } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { Calendar } from '../src/ui/calendar'
import { DateInput } from '../src/ui/date-input'
import { DatePicker } from '../src/ui/date-picker'
import { Input } from '../src/ui/input'
import { parseTimeInput } from '../src/behaviors/time-input'
import { TimeInput } from '../src/ui/time-input'

const render = (view: (h: Html.H<never>) => View.Content<never, never>) =>
  Effect.runPromise(
    HtmlServer.renderToHtml(
      Html.component({
        name: 'DateTimeLabels',
        model: Schema.Null,
        message: Schema.Never,
      }).make({ init: () => null, update: $ => $.model, view }),
      {},
    ),
  ).then(({ html }) => html)

const never = (): never => {
  throw new Error('no commit expected while rendering')
}

test('TimeInput takes translated names for clear, segments and suggestions', async () => {
  const html = await render(h =>
    h.div(
      TimeInput(h, {
        id: 'segments',
        label: 'Beginn',
        presentation: 'select',
        clearable: true,
        clearLabel: 'Beginn leeren',
        partLabels: { hour: 'Stunde', minute: 'Minute' },
        props: { value: '09:30', hourFormat: '24h' },
        onCommit: never,
      }),
      TimeInput(h, {
        id: 'typed',
        label: 'Ende',
        options: ['10:00', '10:30'],
        suggestionsLabel: 'Vorschläge für Ende',
        suggestionsPlaceholder: 'Zeit wählen',
        placeholder: 'HH:MM',
        props: { value: null, hourFormat: '24h' },
        onCommit: never,
      }),
    ),
  )
  assert.match(html, /aria-label="Beginn leeren"/)
  assert.match(html, /aria-label="Beginn, Stunde"/)
  assert.match(html, /aria-label="Beginn, Minute"/)
  assert.match(html, /aria-label="Vorschläge für Ende"/)
  assert.match(html, />Zeit wählen</)
  assert.match(html, /placeholder="HH:MM"/)
  assert.doesNotMatch(html, /"Clear |suggestions"|Choose a time|, hour"/)
})

test('TimeInput shows 12 for noon and midnight on a 12-hour clock', async () => {
  const html = await render(h =>
    h.div(
      TimeInput(h, {
        id: 'noon',
        label: 'Noon',
        presentation: 'select',
        props: { value: '12:00', hourFormat: '12h' },
        onCommit: never,
      }),
      TimeInput(h, {
        id: 'midnight',
        label: 'Midnight',
        presentation: 'select',
        props: { value: '00:05', hourFormat: '12h' },
        onCommit: never,
      }),
    ),
  )
  assert.equal(html.match(/data-slot="select-value"[^>]*>12</g)?.length, 2)
})

test('DateInput takes translated names for clear and the calendar button', async () => {
  const html = await render(h =>
    DateInput(h, {
      id: 'birthday',
      label: 'Geburtstag',
      presentation: 'popover',
      clearable: true,
      clearLabel: 'Geburtstag leeren',
      pickerLabel: 'Kalender für Geburtstag öffnen',
      calendarLabels: { previousMonthLabel: 'Vorheriger Monat' },
      today: '2026-12-02',
      props: { value: '1990-05-17', locale: 'de-DE' },
      onCommit: never,
    }),
  )
  assert.match(html, /aria-label="Geburtstag leeren"/)
  assert.match(html, /aria-label="Kalender für Geburtstag öffnen"/)
  assert.doesNotMatch(html, /Clear|Choose date/)
})

test('Calendar takes a translated week-number heading', async () => {
  const html = await render(h =>
    Calendar(h, {
      weekNumbers: true,
      weekNumberLabel: 'Kalenderwoche',
      weekNumberHeader: 'KW',
      previousMonthLabel: 'Vorheriger Monat',
      nextMonthLabel: 'Nächster Monat',
      props: { today: '2026-12-02', value: '2026-12-02', locale: 'de-DE' },
      onEmit: { Picked: never },
    }),
  )
  assert.match(html, /aria-label="Kalenderwoche"[^>]*>KW</)
  assert.match(html, /aria-label="Vorheriger Monat"/)
  assert.match(html, /aria-label="Nächster Monat"/)
  assert.match(html, />Dezember 2026</)
  assert.doesNotMatch(html, />Wk</)
})

test('parseTimeInput reads a dot like a colon, as in 14.30', () => {
  assert.equal(parseTimeInput('14.30', false), '14:30')
  assert.equal(parseTimeInput('9.05', false), '09:05')
  assert.equal(parseTimeInput('14.30.15', true), '14:30:15')
  assert.equal(parseTimeInput('14:30', false), '14:30')
  assert.equal(parseTimeInput('25.00', false), null)
})

test('DatePicker opens with focus on the selected day, or else on today', async () => {
  const picker = (value: string | null) =>
    render(h =>
      DatePicker(h, {
        key: `picker-${value ?? 'empty'}`,
        label: 'Datum',
        props: {
          defaultOpen: true,
          calendar: { today: '2026-12-03', value, locale: 'de-DE' },
        },
      }),
    )
  const autofocused = (html: string) =>
    html.match(/<button[^>]*autofocus[^>]*>/g) ?? []

  const selected = autofocused(await picker('2026-12-17'))
  assert.equal(selected.length, 1)
  assert.match(selected[0] ?? '', /data-selected/)
  assert.match(selected[0] ?? '', /tabindex="0"/)

  const today = autofocused(await picker(null))
  assert.equal(today.length, 1)
  assert.match(today[0] ?? '', /data-today/)
})

test('TimeInput and DateInput space their labels like Input, so rows line up', async () => {
  const html = await render(h =>
    h.div(
      Input(h, { id: 'name', label: 'Name', props: { value: '' } }),
      TimeInput(h, {
        id: 'time',
        label: 'Uhrzeit',
        props: { value: null, hourFormat: '24h' },
        onCommit: never,
      }),
      DateInput(h, {
        id: 'date',
        label: 'Datum',
        props: { value: null, locale: 'de-DE' },
        onCommit: never,
      }),
    ),
  )
  const classOf = (tag: string | undefined) =>
    (tag?.match(/class="([^"]*)"/)?.[1] ?? '').split(' ')
  for (const id of ['name', 'time', 'date']) {
    const label = classOf(
      html.match(new RegExp(`<label[^>]*for="${id}"[^>]*>`))?.[0],
    )
    assert.ok(
      label.includes('leading-none'),
      `label of ${id}: ${label.join(' ')}`,
    )
    const wrapper = classOf(
      html.match(new RegExp(`<div[^>]*>(?=<label[^>]*for="${id}")`))?.[0],
    )
    assert.ok(
      wrapper.includes('gap-2'),
      `wrapper of ${id}: ${wrapper.join(' ')}`,
    )
  }
})
