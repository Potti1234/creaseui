import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'

import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { gregorianLocale } from '../src/behaviors/calendar'
import {
  isoDateToJalali,
  jalaliMonthCells,
  jalaliMonthLength,
  jalaliToIsoDate,
  toGregorian,
  toJalaali,
} from '../src/behaviors/jalali'
import { Calendar } from '../src/ui/calendar'

/* The docs page pulls in the component barrel, whose stylesheet imports only
   Vite understands. */
registerHooks({
  load: (url, context, next) =>
    url.endsWith('.css')
      ? { format: 'module', source: '', shortCircuit: true }
      : next(url, context),
})
const { JalaliCalendarDemo } = await import('../src/docs/pages/calendar')

const persianParts = new Intl.DateTimeFormat('en-US-u-ca-persian', {
  timeZone: 'UTC',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
})
const intlJalali = (iso: string) => {
  const parts = persianParts.formatToParts(new Date(`${iso}T00:00:00Z`))
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find(item => item.type === type)?.value)
  return { year: part('year'), month: part('month'), day: part('day') }
}

test('Jalali conversion agrees with the Intl Persian calendar', () => {
  assert.deepEqual(toJalaali({ year: 2025, month: 3, day: 21 }), {
    year: 1404,
    month: 1,
    day: 1,
  })
  assert.deepEqual(toGregorian({ year: 1404, month: 1, day: 1 }), {
    year: 2025,
    month: 3,
    day: 21,
  })
  assert.equal(jalaliToIsoDate({ year: 1404, month: 3, day: 22 }), '2025-06-12')
  const start = Date.UTC(2020, 0, 1)
  for (let day = 0; day < 3_000; day += 1) {
    const iso = new Date(start + day * 86_400_000).toISOString().slice(0, 10)
    const jalali = isoDateToJalali(iso)
    assert.deepEqual(jalali, intlJalali(iso), iso)
    assert.equal(jalaliToIsoDate(jalali), iso)
  }
})

test('a Jalali month grid starts on Saturday and covers the whole month', () => {
  const cells = jalaliMonthCells(1404, 3)
  assert.equal(cells.length, 42)
  const inMonth = cells.filter(cell => cell.inMonth)
  assert.equal(inMonth.length, jalaliMonthLength(1404, 3))
  const first = inMonth[0]
  assert.ok(first !== undefined)
  assert.equal(first.day, 1)
  // 1 Khordad 1404 is Thursday 2025-05-22: five leading cells from Saturday.
  assert.equal(jalaliToIsoDate(first), '2025-05-22')
  assert.equal(cells.indexOf(first), 5)
})

test('the Persian docs example renders a real Jalali month', async () => {
  const { html } = await Effect.runPromise(
    HtmlServer.renderToHtml(JalaliCalendarDemo, {}),
  )
  assert.match(html, /dir="rtl"/)
  assert.match(html, /<h2[^>]*>خرداد ۱۴۰۴<\/h2>/)
  assert.match(
    html,
    /aria-selected="true"[^>]*>\s*<button[^>]*data-date="2025-06-12"[^>]*>۲۲</,
  )
  assert.equal(html.match(/aria-selected="true"/g)?.length, 1)
  assert.match(html, /data-date="2025-05-22"[^>]*>۱</)
  assert.match(html, /data-date="2025-06-21"[^>]*>۳۱</)
})

const Fixture = Html.component({
  name: 'CalendarCellSizeFixture',
  props: Schema.Struct({
    cellSize: Schema.optional(Schema.String),
    locale: Schema.String,
  }),
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: h =>
    Calendar(h, {
      props: { today: '2026-07-28', value: null, locale: h.props.locale },
      cellSize: h.props.cellSize,
    }),
})

const rootTag = (html: string) =>
  html.match(/<div[^>]*data-slot="calendar"[^>]*>/)?.[0] ?? ''

test('cellSize sets --cell-size on the root and the default keeps 2rem cells', async () => {
  const { html: sized } = await Effect.runPromise(
    HtmlServer.renderToHtml(Fixture, { cellSize: '2.5rem', locale: 'en-US' }),
  )
  assert.match(rootTag(sized), /style="--cell-size:\s*2\.5rem;?"/)
  const { html } = await Effect.runPromise(
    HtmlServer.renderToHtml(Fixture, { locale: 'en-US' }),
  )
  const root = rootTag(html)
  assert.doesNotMatch(root, /style=/)
  assert.match(root, /\[--cell-size:--spacing\(8\)\]/)
  assert.match(html, /<button[^>]*class="size-\(--cell-size\) /)
  assert.match(html, /<th[^>]*class="h-\(--cell-size\) w-\(--cell-size\) /)
})

test('locales with another default calendar label the Gregorian grid in Gregorian', async () => {
  assert.equal(gregorianLocale('en-US'), 'en-US')
  assert.equal(gregorianLocale('fa-IR'), 'fa-IR-u-ca-gregory')
  assert.equal(gregorianLocale('fa-IR-u-ca-persian'), 'fa-IR-u-ca-gregory')
  const { html } = await Effect.runPromise(
    HtmlServer.renderToHtml(Fixture, { locale: 'fa-IR' }),
  )
  const july = new Intl.DateTimeFormat('fa-IR-u-ca-gregory', {
    timeZone: 'UTC',
    month: 'long',
    year: 'numeric',
  }).format(new Date('2026-07-01T00:00:00Z'))
  assert.ok(html.includes(july), july)
})
