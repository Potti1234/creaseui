import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { View } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { HtmlLocator, HtmlPlay } from 'effect/ui/html/testing'
import { Locator, TestHost } from 'effect/ui/testing'
import { Effect, Schema } from 'effect'

import {
  barChartLabelIndexes,
  barChartLayout,
} from '../src/behaviors/bar-chart'
import { meterLevel } from '../src/behaviors/meter'
import { BarChart, BarChartTable } from '../src/ui/bar-chart'
import { BarChart as BarChartFromChart } from '../src/ui/chart'
import { Meter } from '../src/ui/meter'

const render = (view: (h: Html.H<never>) => View.Content<never, never>) =>
  Effect.runPromise(
    HtmlServer.renderToHtml(
      Html.component({
        name: 'BarChartMeterFixture',
        model: Schema.Null,
        message: Schema.Never,
      }).make({ init: () => null, update: $ => $.model, view }),
      {},
    ),
  ).then(({ html }) => html)

const euro = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
})
const revenue = [
  { label: 'Mo', name: 'Montag, 7. Dezember', value: 1250.5 },
  { label: 'Di', name: 'Dienstag, 8. Dezember', value: 0 },
  { label: 'Mi', name: 'Mittwoch, 9. Dezember', value: 310 },
]

test('the layout scales from zero and keeps a value above zero visible', () => {
  const layout = barChartLayout([100, 0, 0.01, -5, Number.NaN], {
    width: 100,
    height: 100,
    minBarHeight: 2,
  })
  assert.equal(layout.max, 100)
  assert.deepEqual(
    layout.bars.map(bar => bar.height),
    [100, 0, 2, 0, 0],
  )
  assert.equal(layout.bars[0]?.y, 0)
  assert.equal(layout.bars[1]?.y, 100)
  assert.deepEqual(
    barChartLayout([0, 0], { width: 100, height: 100 }).bars.map(
      bar => bar.height,
    ),
    [0, 0],
  )
  assert.deepEqual(barChartLayout([], { width: 100, height: 100 }).bars, [])
})

test('the layout takes a larger scale and mirrors right to left', () => {
  const layout = barChartLayout([50, 25], {
    width: 100,
    height: 100,
    max: 200,
    rtl: true,
  })
  assert.equal(layout.max, 200)
  assert.deepEqual(
    layout.bars.map(bar => [bar.slot, bar.height, bar.centerPercent]),
    [
      [1, 25, 75],
      [0, 12.5, 25],
    ],
  )
  // A smaller scale than the data does not cut bars off.
  assert.equal(
    barChartLayout([50], { width: 100, height: 100, max: 10 }).max,
    50,
  )
})

test('axis labels thin out evenly and keep the first and last', () => {
  assert.deepEqual([...barChartLabelIndexes(6, 12)], [0, 1, 2, 3, 4, 5])
  assert.deepEqual([...barChartLabelIndexes(31, 4)], [0, 10, 20, 30])
  assert.deepEqual([...barChartLabelIndexes(8, 3)], [0, 4, 7])
  assert.deepEqual([...barChartLabelIndexes(0, 3)], [])
})

test('each bar is a list item named with its name and formatted value', async () => {
  const html = await render(h =>
    BarChart(h, {
      data: revenue,
      ariaLabel: 'Umsatz je Tag',
      formatValue: value => euro.format(value),
    }),
  )
  assert.match(html, /<svg[^>]*aria-label="Umsatz je Tag"[^>]*role="list"/)
  assert.equal(html.match(/role="listitem"/g)?.length, 3)
  assert.match(html, /aria-label="Montag, 7\. Dezember: 1\.250,50\s€"/)
  assert.match(html, /aria-label="Dienstag, 8\. Dezember: 0,00\s€"/)
  // A non-interactive chart has no tab stops and names each bar's area.
  assert.doesNotMatch(html, /tabindex/)
  assert.match(html, /<title>Mittwoch, 9\. Dezember: 310,00\s€<\/title>/)
  // Axis labels are visual only; the names carry them.
  assert.match(html, /aria-hidden="true" data-slot="bar-chart-axis"/)
})

test('BarChart is still exported from the chart module', async () => {
  assert.equal(BarChartFromChart, BarChart)
  const html = await render(h =>
    BarChartFromChart(h, { data: [{ label: 'Jan', value: 12 }] }),
  )
  assert.match(html, /aria-label="Bar chart"/)
  assert.match(html, /aria-label="Jan: 12"/)
})

test('valueText overrides the formatter and the scale shows the maximum', async () => {
  const html = await render(h =>
    BarChart(h, {
      data: [
        { label: 'A', value: 3, valueText: 'three' },
        { label: 'B', value: 1 },
      ],
      max: 4,
      showScale: true,
      formatValue: value => `${value} visits`,
    }),
  )
  assert.match(html, /aria-label="A: three"/)
  assert.match(html, /aria-label="B: 1 visits"/)
  assert.match(html, /data-slot="bar-chart-scale"[^>]*>4 visits</)
})

test('empty data shows a text instead of an empty plot', async () => {
  const html = await render(h =>
    BarChart(h, { data: [], emptyText: 'Keine Daten im Zeitraum.' }),
  )
  assert.match(
    html,
    /data-slot="bar-chart-empty"[^>]*>Keine Daten im Zeitraum\.</,
  )
  assert.doesNotMatch(html, /<svg/)
})

test('the accessible alternative is hidden beside the chart or shown in its place', async () => {
  const table = (h: Html.H<never>) =>
    BarChartTable(h, {
      data: revenue,
      labelHeader: 'Tag',
      valueHeader: 'Umsatz',
      ariaLabel: 'Umsatz je Tag',
      formatValue: value => euro.format(value),
    })
  const beside = await render(h =>
    BarChart(h, {
      data: revenue,
      accessibleAlternative: table(h),
    }),
  )
  assert.match(beside, /<svg/)
  assert.match(
    beside,
    /class="sr-only" data-slot="bar-chart-accessible-alternative"/,
  )
  assert.match(beside, /<th[^>]*scope="col"[^>]*>Tag<\/th>/)
  assert.match(beside, /<th[^>]*scope="row"[^>]*>Montag, 7\. Dezember<\/th>/)
  assert.match(beside, /<td[^>]*>1\.250,50\s€<\/td>/)

  const instead = await render(h =>
    BarChart(h, {
      data: revenue,
      display: 'alternative',
      accessibleAlternative: table(h),
    }),
  )
  assert.doesNotMatch(instead, /<svg/)
  assert.doesNotMatch(instead, /sr-only/)
  assert.match(
    instead,
    /data-slot="bar-chart-table" aria-label="Umsatz je Tag"/,
  )
})

const InteractiveFixture = Html.component({
  name: 'InteractiveBarChartFixture',
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: h =>
    BarChart(h, {
      id: 'revenue',
      data: revenue,
      ariaLabel: 'Umsatz je Tag',
      interactive: true,
      formatValue: value => euro.format(value),
    }),
})

const bar = (name: RegExp) => HtmlLocator.role('listitem', { name })
const tooltip = Locator.attr('data-slot', 'bar-chart-tooltip')

test('an interactive chart has one tab stop, shows the focused value and moves with the arrow keys', () =>
  Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(InteractiveFixture, {})
        yield* play.expect(Locator.attr('tabindex', '0')).toHaveCount(1)
        yield* play.expect(bar(/^Montag/)).toHaveAttribute('tabindex', '0')
        yield* play.expect(tooltip).toHaveCount(0)

        yield* play.focus(bar(/^Montag/))
        yield* play
          .expect(tooltip)
          .toHaveText(/Montag, 7\. Dezember\s*1\.250,50\s€/)
        yield* play.expect(tooltip).toHaveAttribute('aria-hidden', 'true')

        yield* play.keydown(bar(/^Montag/), 'ArrowRight')
        yield* play.expect(bar(/^Dienstag/)).toBeFocused()
        yield* play.expect(bar(/^Dienstag/)).toHaveAttribute('tabindex', '0')
        yield* play.expect(bar(/^Montag/)).toHaveAttribute('tabindex', '-1')
        yield* play
          .expect(tooltip)
          .toHaveText(/Dienstag, 8\. Dezember\s*0,00\s€/)

        yield* play.keydown(bar(/^Dienstag/), 'End')
        yield* play.expect(bar(/^Mittwoch/)).toBeFocused()
        yield* play.keydown(bar(/^Mittwoch/), 'ArrowRight')
        yield* play.expect(bar(/^Mittwoch/)).toBeFocused()
        yield* play.keydown(bar(/^Mittwoch/), 'Home')
        yield* play.expect(bar(/^Montag/)).toBeFocused()

        yield* play.keydown(bar(/^Montag/), 'Escape')
        yield* play.expect(tooltip).toHaveCount(0)
      }),
    ).pipe(Effect.provide(TestHost.layer())),
  ))

test('hovering a bar shows its tooltip until the pointer leaves the plot', () =>
  Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(InteractiveFixture, {})
        yield* play.fire(bar(/^Mittwoch/), 'pointerenter')
        yield* play
          .expect(tooltip)
          .toHaveText(/Mittwoch, 9\. Dezember\s*310,00\s€/)
        yield* play.fire(
          Locator.attr('data-slot', 'bar-chart-plot'),
          'pointerleave',
        )
        yield* play.expect(tooltip).toHaveCount(0)
      }),
    ).pipe(Effect.provide(TestHost.layer())),
  ))

test('meterLevel rates a value the way the native meter does', () => {
  // Optimum in the middle: both outer levels are suboptimum.
  assert.deepEqual(meterLevel({ value: 50, low: 25, high: 75 }), {
    level: 'medium',
    state: 'optimum',
  })
  assert.deepEqual(meterLevel({ value: 90, low: 25, high: 75 }), {
    level: 'high',
    state: 'suboptimum',
  })
  // Optimum low, as for an error rate.
  assert.deepEqual(meterLevel({ value: 90, low: 25, high: 75, optimum: 0 }), {
    level: 'high',
    state: 'even-less-good',
  })
  assert.deepEqual(meterLevel({ value: 50, low: 25, high: 75, optimum: 0 }), {
    level: 'medium',
    state: 'suboptimum',
  })
  // Optimum high, as for a battery.
  assert.deepEqual(meterLevel({ value: 10, low: 25, high: 75, optimum: 100 }), {
    level: 'low',
    state: 'even-less-good',
  })
  // Values and thresholds outside the range are clamped.
  assert.deepEqual(
    meterLevel({ value: 500, min: 0, max: 10, low: -3, high: 40 }),
    { level: 'medium', state: 'optimum' },
  )
  assert.deepEqual(meterLevel({ value: Number.NaN }), {
    level: 'medium',
    state: 'optimum',
  })
})

test('Meter reports its value, range and label through the kit', async () => {
  const html = await render(h =>
    Meter(h, {
      id: 'storage',
      label: 'Storage',
      showValue: true,
      props: { value: 12, max: 16, valueText: '12 of 16 GB' },
    }),
  )
  assert.match(html, /role="meter"/)
  assert.match(html, /aria-valuemin="0"/)
  assert.match(html, /aria-valuemax="16"/)
  assert.match(html, /aria-valuenow="12"/)
  assert.match(html, /aria-valuetext="12 of 16 GB"/)
  assert.match(html, /aria-labelledby="[^"]+"/)
  assert.match(html, />Storage</)
  assert.match(html, /aria-hidden="true"[^>]*>12 of 16 GB</)
  assert.match(html, /style="[^"]*width:75%/)
  assert.doesNotMatch(html, /data-state=/)
})

test('Meter names a level that is not the optimum in text, never by color alone', async () => {
  const html = await render(h =>
    h.div(
      Meter(h, {
        id: 'busy',
        label: 'Anna',
        showValue: true,
        props: { value: 95 },
        thresholds: { low: 40, high: 90, optimum: 70 },
        levelLabels: { high: 'Hoch' },
      }),
      Meter(h, {
        id: 'fine',
        ariaLabel: 'Ben',
        props: { value: 70 },
        thresholds: { low: 40, high: 90, optimum: 70 },
      }),
      Meter(h, {
        id: 'quiet',
        ariaLabel: 'Cleo',
        props: { value: 10, valueText: '10 %' },
        thresholds: { low: 40, high: 90, optimum: 70 },
      }),
    ),
  )
  assert.match(html, /aria-valuetext="95%, Hoch"/)
  assert.match(
    html,
    /data-slot="meter-level" data-state="suboptimum"[^>]*>Hoch</,
  )
  assert.match(html, /data-slot="meter-indicator" data-state="suboptimum"/)
  assert.match(html, />95%</)
  // At the optimum the indicator keeps the default color and needs no text.
  assert.match(html, /aria-label="Ben"[^>]*data-state="optimum"/)
  assert.match(html, /aria-valuetext="70%"/)
  assert.equal(html.match(/data-slot="meter-level"/g)?.length, 2)
  assert.match(html, /aria-valuetext="10 %, Low"/)
})
