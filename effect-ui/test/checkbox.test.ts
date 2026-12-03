import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { Checkbox } from '../src/ui/checkbox'

const render = async (
  view: (h: Html.H<never>) => ReturnType<typeof Checkbox<never>>,
) => {
  const Fixture = Html.component({
    name: 'Checkboxes',
    model: Schema.Null,
    message: Schema.Never,
  }).make({
    init: () => null,
    update: $ => $.model,
    view: h => view(h),
  })
  const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Fixture, {}))
  return html
}

/* A consent text runs over several lines: it keeps the normal line height
   of its size, and the box sits on its first line. */
test('a Checkbox label keeps the normal line height', async () => {
  const html = await render(h =>
    Checkbox(h, {
      id: 'terms',
      label:
        'I agree to the terms and conditions and to the processing of my data for this booking.',
    }),
  )
  const label = /<label ([^>]*)>/.exec(html)?.[1] ?? ''
  assert.match(label, /for="terms"/)
  assert.doesNotMatch(label, /leading-/)
})

test('with a label, the control sits in a box one line high', async () => {
  const html = await render(h =>
    Checkbox(h, { id: 'news', label: 'News', className: 'size-5' }),
  )
  assert.match(
    html,
    /<span class="flex h-5 shrink-0 items-center" data-slot="checkbox-control"><button [^>]*class="[^"]*\bsize-5\b[^"]*"[^>]*data-slot="checkbox"/,
  )
})

test('without a label, the control stands alone', async () => {
  const html = await render(h =>
    Checkbox(h, { id: 'row-1', ariaLabel: 'Select row' }),
  )
  assert.doesNotMatch(html, /checkbox-control/)
  assert.match(
    html,
    /<div class="flex items-start gap-2" data-slot="checkbox-field"><button /,
  )
})
