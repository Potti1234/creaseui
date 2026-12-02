import assert from 'node:assert/strict'
import { test } from 'node:test'

import { UiSchema } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { HtmlLocator, HtmlPlay } from 'effect/ui/html/testing'
import { Locator, TestHost } from 'effect/ui/testing'
import { Effect, Schema } from 'effect'

import { CalendarRange } from '../src/behaviors/calendar'
import { DateRangeInput } from '../src/ui/date-range-input'

const StatusFixture = Html.component({
  name: 'DateRangeInputStatusFixture',
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: h =>
    h.div(
      DateRangeInput(h, {
        id: 'booking',
        label: 'Booking period',
        description: 'Pick your stay',
        status: { type: 'error', message: 'Dates are taken' },
        props: { calendar: { today: '2028-02-29', value: null } },
        onEmit: { OpenChanged: () => undefined, Picked: () => undefined },
      }),
      DateRangeInput(h, {
        id: 'preferred',
        label: 'Preferred period',
        status: { type: 'warning', message: 'High demand' },
        props: { calendar: { today: '2028-02-29', value: null } },
        onEmit: { OpenChanged: () => undefined, Picked: () => undefined },
      }),
    ),
})

const tagWithId = (html: string, id: string) =>
  html.match(new RegExp(`<[a-z]+[^>]*\\bid="${id}"[^>]*>`))?.[0] ?? ''

test('a typed status renders through FieldStatus with its icon in the wrapper', async () => {
  const { html } = await Effect.runPromise(
    HtmlServer.renderToHtml(StatusFixture, {}),
  )
  const trigger = tagWithId(html, 'booking')
  assert.match(trigger, /aria-invalid="true"/)
  assert.match(trigger, /aria-describedby="booking-description booking-status"/)
  const status = tagWithId(html, 'booking-status')
  assert.match(status, /data-slot="field-status"/)
  assert.match(status, /data-type="error"/)
  assert.match(html, /Dates are taken/)
  assert.match(
    html,
    /data-slot="date-range-input-wrapper"[^>]*data-status="error"[\s\S]*?data-slot="date-range-input-status-icon"[^>]*data-type="error"/,
  )

  const warning = tagWithId(html, 'preferred')
  assert.doesNotMatch(warning, /aria-invalid/)
  assert.match(warning, /aria-describedby="preferred-status"/)
  assert.match(tagWithId(html, 'preferred-status'), /data-type="warning"/)
})

const Message = UiSchema.TaggedEnum({
  Picked: { value: Schema.NullOr(CalendarRange) },
})
const ToggleFixture = Html.component({
  name: 'DateRangeInputToggleFixture',
  model: Schema.NullOr(CalendarRange),
  message: Message,
}).make({
  init: () => null,
  update: (_, { value }) => value,
  view: (h, value) =>
    h.div(
      DateRangeInput(h, {
        id: 'period',
        label: 'Period',
        props: { calendar: { today: '2028-02-29', value, locale: 'en-US' } },
        onEmit: {
          OpenChanged: () => undefined,
          Picked: ({ value }) => Message.Picked({ value }),
        },
      }),
    ),
})

test('the calendar icon is a button that toggles the panel', () =>
  Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(ToggleFixture, {})
        const toggle = Locator.attr('data-slot', 'date-range-input-toggle')
        const trigger = Locator.attr('data-slot', 'date-range-input-trigger')
        const grid = HtmlLocator.role('grid')
        yield* play.expect(toggle).toHaveAttribute('type', 'button')
        yield* play.expect(toggle).toHaveAttribute('aria-expanded', 'false')
        yield* play
          .expect(toggle)
          .toHaveAttribute('aria-label', 'Open calendar')
        yield* play.expect(grid).toHaveCount(0)

        yield* play.click(toggle)
        yield* play.expect(grid).toHaveCount(1)
        yield* play.expect(toggle).toHaveAttribute('aria-expanded', 'true')
        yield* play
          .expect(toggle)
          .toHaveAttribute('aria-label', 'Close calendar')
        yield* play.expect(toggle).toHaveAttribute('aria-controls', /.+/)

        yield* play.click(toggle)
        yield* play.expect(grid).toHaveCount(0)
        yield* play.expect(toggle).toHaveAttribute('aria-expanded', 'false')

        // Opened by the text button, the icon still closes it.
        yield* play.click(trigger)
        yield* play.expect(grid).toHaveCount(1)
        yield* play.expect(trigger).toHaveAttribute('aria-expanded', 'true')
        yield* play.click(toggle)
        yield* play.expect(grid).toHaveCount(0)
      }),
    ).pipe(Effect.provide(TestHost.layer())),
  ))
