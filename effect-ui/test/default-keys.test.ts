import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { Checkbox } from '../src/ui/checkbox'
import { Collapsible } from '../src/ui/collapsible'
import { NumberInput } from '../src/ui/number-input'

/* Components that wrap a keyed kit component take their key from `id`, so
   several of them render side by side without an explicit key. */
const Fixture = Html.component({
  name: 'DefaultKeys',
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: h =>
    h.form(
      Checkbox(h, { id: 'terms', label: 'Terms', props: { checked: false } }),
      Checkbox(h, { id: 'news', label: 'News', props: { checked: true } }),
      NumberInput(h, { id: 'adults', label: 'Adults', props: { value: 2 } }),
      NumberInput(h, { id: 'kids', label: 'Kids', props: { value: 0 } }),
      Collapsible(h, {
        id: 'more',
        trigger: h.button.children('More'),
        content: 'Details',
        props: {},
      }),
      Collapsible(h, {
        id: 'less',
        trigger: h.button.children('Less'),
        content: 'Details',
        props: {},
      }),
    ),
})

test('Checkbox, NumberInput and Collapsible default their key to the id', async () => {
  const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Fixture, {}))
  for (const id of ['terms', 'news', 'adults', 'kids'])
    assert.match(html, new RegExp(`id="${id}"`))
  assert.equal(html.match(/>Details</g)?.length ?? 0, 0)
  assert.match(html, />More</)
  assert.match(html, />Less</)
})
