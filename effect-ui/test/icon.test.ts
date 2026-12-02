import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'
import { MapPin } from 'lucide'

import { Icon } from '../src/ui/icon'

/* Built-in icons render by name; any other Lucide icon comes from the
   `lucide` package as nodes, without growing the built-in set. */
const Fixture = Html.component({
  name: 'Icons',
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: h =>
    h.div(
      Icon(h, { name: 'search' }),
      Icon(h, { icon: MapPin, size: 'sm', ariaLabel: 'Standort' }),
    ),
})

test('Icon renders a built-in name and a lucide node', async () => {
  const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Fixture, {}))
  const svgs = html.match(/<svg[^>]*>.*?<\/svg>/gs) ?? []
  assert.equal(svgs.length, 2)
  const [, pin] = svgs
  assert.match(pin ?? '', /aria-label="Standort"/)
  assert.match(pin ?? '', /width="16"/)
  assert.match(pin ?? '', /<circle[^>]*cx="12"[^>]*cy="10"[^>]*r="3"/)
  assert.doesNotMatch(html, /data-icon-missing/)
})
