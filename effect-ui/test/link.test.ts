import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { Link } from '../src/ui/link'

const render = async (
  view: (h: Html.H<never>) => ReturnType<typeof Link<never>>,
) => {
  const Fixture = Html.component({
    name: 'Links',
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

test('Link wraps its text in an accent-colored inline span', async () => {
  const html = await render(h => Link(h, { href: '/a', children: 'Terms' }))
  const span = /<a [^>]*href="\/a"[^>]*><span [^>]*style="([^"]*)"/.exec(html)
  assert.match(span?.[1] ?? '', /display:\s*inline/)
  assert.match(span?.[1] ?? '', /color:\s*var\(--primary\)/)
})

/* A card or row that is a link as a whole: the children go straight into
   the <a>, which takes the color of its surroundings and is a block, so
   the card needs no display or color overrides. */
test('a plain Link puts its children straight into a block <a>', async () => {
  const html = await render(h =>
    Link(h, {
      href: '/services/cut',
      variant: 'plain',
      className: 'flex items-center gap-3 rounded-xl border px-4 py-3',
      children: [
        h.span.class('grid').children(h.span.children('Cut')),
        h.span.children('30 min'),
      ],
    }),
  )
  const anchor = /<a ([^>]*)>(.*)<\/a>/s.exec(html)
  assert.ok(anchor)
  const [, attributes = '', inner = ''] = anchor
  assert.match(attributes, /data-variant="plain"/)
  // className wins over the block default, as with any other part.
  assert.match(attributes, /class="[^"]*\bflex\b/)
  assert.doesNotMatch(attributes, /class="[^"]*\bblock\b/)
  assert.doesNotMatch(attributes, /hover:underline/)
  assert.match(inner, /^<span class="grid">/)
  assert.doesNotMatch(inner, /var\(--primary\)/)
})

test('a plain Link without className is a block', async () => {
  const html = await render(h =>
    Link(h, { href: '/b', variant: 'plain', children: 'Row' }),
  )
  assert.match(html, /<a [^>]*class="block [^"]*"[^>]*>Row<\/a>/)
})
