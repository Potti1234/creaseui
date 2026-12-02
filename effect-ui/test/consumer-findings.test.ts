import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { View } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { Badge } from '../src/ui/badge'
import { Button } from '../src/ui/button'
import { Card } from '../src/ui/card'
import { Dialog } from '../src/ui/dialog'
import { Input } from '../src/ui/input'

const render = (view: (h: Html.H<never>) => View.Content<never, never>) =>
  Effect.runPromise(
    HtmlServer.renderToHtml(
      Html.component({
        name: 'ConsumerFindings',
        model: Schema.Null,
        message: Schema.Never,
      }).make({ init: () => null, update: $ => $.model, view }),
      {},
    ),
  ).then(({ html }) => html)

test('Card parts and roots accept a single child as well as arrays', async () => {
  const html = await render(h =>
    h.div(
      Card(h, {
        id: 'parts',
        children: parts => [
          parts.header({
            children: [
              parts.title({ children: 'Single title' }),
              parts.description({ children: h.span.children('Described') }),
            ],
          }),
          parts.content({ children: ['Array', ' content'] }),
          parts.footer({ children: 'Footer' }),
        ],
      }),
      Card(h, { id: 'plain', children: 'Plain card' }),
      Badge(h, { children: 'Badge text' }),
    ),
  )
  assert.match(html, /<h3[^>]*data-slot="card-title"[^>]*>Single title<\/h3>/)
  assert.match(
    html,
    /data-slot="card-description"[^>]*><span>Described<\/span><\/div>/,
  )
  assert.match(html, /data-slot="card-content"[^>]*>Array content<\/div>/)
  assert.match(html, /data-slot="card-footer"[^>]*>Footer<\/div>/)
  assert.match(html, /id="plain"[^>]*>Plain card<\/div>/)
  assert.match(html, />Badge text</)
})

test('Button takes children and an accessible name', async () => {
  const html = await render(h =>
    h.div(
      Button(h, { ariaLabel: 'Delete row', children: 'x', size: 'icon' }),
      Button(h, { element: h.button.children('Kept') }),
    ),
  )
  assert.match(html, /<button[^>]*aria-label="Delete row"[^>]*>x<\/button>/)
  assert.match(html, /<button(?![^>]*aria-label)[^>]*>Kept<\/button>/)
})

test('Input sets aria-invalid only when invalid and keeps the element value otherwise', async () => {
  const html = await render(h =>
    h.div(
      Input(h, { id: 'invalid', invalid: true, props: { value: '' } }),
      Input(h, {
        id: 'kept',
        element: h.input.attr('aria-invalid', 'false'),
        props: { value: '' },
      }),
      Input(h, { id: 'plain', props: { value: '' } }),
    ),
  )
  assert.match(html, /<input(?=[^>]*id="invalid")[^>]*aria-invalid="true"/)
  assert.match(html, /<input(?=[^>]*id="kept")[^>]*aria-invalid="false"/)
  assert.match(html, /<input(?=[^>]*id="plain")(?![^>]*aria-invalid=)[^>]*>/)
})

test('Dialog close button label is configurable and the popup resets inherited text', async () => {
  const html = await render(h =>
    Dialog(h, {
      props: { defaultOpen: true },
      title: 'Bearbeiten',
      closeLabel: 'Schließen',
      trigger: h.button.children('Open'),
    }),
  )
  assert.match(html, /data-slot="dialog-close"[^>]*aria-label="Schließen"/)
  // Drawn in place (e.g. in a table cell), the popup resets inherited text.
  assert.match(html, /class="[^"]*text-start font-normal whitespace-normal/)
})

/* Type-level: children keep their requirements. A plain child adds none, a
   child that needs a service still surfaces it (no `any` from defaults). */
interface Service {
  readonly _: unique symbol
}
declare const needsService: View.Element<never, Service>
export const typeChecks = (h: Html.H<never>) => {
  const plain: View.Input<never, never> = Card(h, {
    children: parts => [parts.title({ children: 'Title' })],
  })
  // @ts-expect-error the Service requirement must not be erased
  const erased: View.Input<never, never> = Card(h, {
    children: parts => [parts.content({ children: needsService })],
  })
  const kept: View.Input<never, Service> = Card(h, {
    children: parts => [parts.content({ children: needsService })],
  })
  const button: View.Input<never, never> = Button(h, { children: 'Save' })
  return [plain, erased, kept, button]
}
