import assert from 'node:assert/strict'
import { afterEach, mock, test } from 'node:test'

import { UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { HtmlLocator, HtmlPlay } from 'effect/ui/html/testing'
import { Locator, TestHost } from 'effect/ui/testing'
import { Effect, Schema } from 'effect'

import { localCalendarDate, localToday } from '../src/behaviors/calendar'
import { DateInput } from '../src/ui/date-input'

// Node reads TZ again when it changes; each test file runs in its own process.
const withZone = <A>(zone: string, run: () => A): A => {
  const previous = process.env['TZ']
  process.env['TZ'] = zone
  try {
    return run()
  } finally {
    if (previous === undefined) delete process.env['TZ']
    else process.env['TZ'] = previous
  }
}

afterEach(() => mock.timers.reset())

test('localCalendarDate gives the local day, not the UTC day', () => {
  // 00:30 in Berlin (CET, UTC+1) is still the previous day in UTC.
  const winter = new Date('2026-12-06T23:30:00Z')
  assert.equal(winter.toISOString().slice(0, 10), '2026-12-06')
  assert.equal(
    withZone('Europe/Berlin', () => localCalendarDate(winter)),
    '2026-12-07',
  )
  // 01:30 in summer (CEST, UTC+2), at the turn of a month.
  const summer = new Date('2026-06-30T23:30:00Z')
  assert.equal(
    withZone('Europe/Berlin', () => localCalendarDate(summer)),
    '2026-07-01',
  )
  // West of UTC the local day lags behind instead.
  assert.equal(
    withZone('America/Los_Angeles', () =>
      localCalendarDate(new Date('2026-01-01T05:00:00Z')),
    ),
    '2025-12-31',
  )
  assert.equal(
    withZone('UTC', () => localCalendarDate(winter)),
    '2026-12-06',
  )
})

test('localCalendarDate pads month, day and year', () => {
  const early = new Date(2026, 0, 5)
  assert.equal(localCalendarDate(early), '2026-01-05')
  const ancient = new Date(2026, 2, 9)
  ancient.setFullYear(987)
  assert.equal(localCalendarDate(ancient), '0987-03-09')
})

test('localToday reads the clock in the local time zone', () => {
  mock.timers.enable({
    apis: ['Date'],
    now: new Date('2026-12-06T23:30:00Z'),
  })
  assert.equal(
    withZone('Europe/Berlin', () => localToday()),
    '2026-12-07',
  )
})

const Message = UiSchema.TaggedEnum({
  Committed: { value: Schema.NullOr(Schema.String) },
})
const fixture = (options: {
  readonly today?: string
  readonly format?: 'date_long'
}) =>
  Html.component({
    name: 'LocalTodayFixture',
    model: Schema.NullOr(Schema.String),
    message: Message,
  }).make({
    init: () => null,
    update: (_, { value }) => value,
    view: (h, value) =>
      h.div(
        DateInput(h, {
          id: 'day',
          label: 'Day',
          presentation: 'popover',
          ...options,
          props: { value, locale: 'en-US' },
          onCommit: value => Message.Committed({ value }),
        }),
        h.output(value ?? 'No date'),
      ),
  })

/** Opens the calendar and checks the day it marks with aria-current="date". */
const expectMarkedToday = (
  options: Parameters<typeof fixture>[0],
  label: RegExp,
) =>
  Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(fixture(options), {})
        yield* play.click(
          HtmlLocator.role('button', { name: 'Choose date for Day' }),
        )
        yield* play
          .expect(Locator.attr('aria-current', 'date'))
          .toHaveAttribute('aria-label', label)
      }),
    ).pipe(Effect.provide(TestHost.layer())),
  )

test('DateInput without today marks the local day, also just after midnight', async () => {
  const previous = process.env['TZ']
  process.env['TZ'] = 'Europe/Berlin'
  mock.timers.enable({
    apis: ['Date'],
    now: new Date('2026-12-06T23:30:00Z'),
  })
  try {
    await expectMarkedToday({}, /December 7, 2026/)
  } finally {
    if (previous === undefined) delete process.env['TZ']
    else process.env['TZ'] = previous
  }
})

test('DateInput marks the today it is given, not the clock', async () => {
  mock.timers.enable({
    apis: ['Date'],
    now: new Date('2026-12-06T23:30:00Z'),
  })
  await expectMarkedToday({ today: '2026-12-02' }, /December 2, 2026/)
})

test('a typed date without a year takes the year of today', () =>
  Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(
          fixture({ today: '2031-03-01', format: 'date_long' }),
          {},
        )
        const field = HtmlLocator.label('Day')
        yield* play.focus(field)
        yield* play.type(field, 'May 17')
        yield* play.blur(field)
        yield* play.expect(HtmlLocator.role('status')).toHaveText('2031-05-17')
      }),
    ).pipe(Effect.provide(TestHost.layer())),
  ))
