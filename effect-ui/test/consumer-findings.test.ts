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
import { Table } from '../src/ui/table'
import { Textarea } from '../src/ui/textarea'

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

const classOf = (html: string, marker: RegExp): readonly string[] => {
  const tag = new RegExp(`<[^>]*${marker.source}[^>]*>`).exec(html)?.[0] ?? ''
  return /class="([^"]*)"/.exec(tag)?.[1]?.split(' ') ?? []
}

test('className overrides beat conflicting built-in classes', async () => {
  const html = await render(h =>
    h.div(
      Dialog(h, {
        props: { defaultOpen: true },
        title: 'Wide',
        className: 'max-w-2xl',
        trigger: h.button.children('Open'),
      }),
      Input(h, { id: 'auto', className: 'w-auto', props: { value: '' } }),
      Input(h, {
        id: 'fixed',
        element: h.input.class('w-32'),
        props: { value: '' },
      }),
      Table(h, {
        children: parts => [
          parts.header({
            children: [
              parts.row({
                children: [
                  parts.head({ className: 'text-end', children: 'Sum' }),
                ],
              }),
            ],
          }),
        ],
      }),
    ),
  )
  const popup = classOf(html, /role="dialog"/)
  assert.ok(
    popup.includes('max-w-2xl') && !popup.includes('max-w-lg'),
    popup.join(' '),
  )
  const auto = classOf(html, /id="auto"/)
  assert.ok(auto.includes('w-auto') && !auto.includes('w-full'), auto.join(' '))
  const fixed = classOf(html, /id="fixed"/)
  assert.ok(
    fixed.includes('w-32') && !fixed.includes('w-full'),
    fixed.join(' '),
  )
  const head = classOf(html, /data-slot="table-head"/)
  assert.ok(
    head.includes('text-end') && !head.includes('text-start'),
    head.join(' '),
  )
})

test('Textarea keeps a Field-provided aria-invalid unless invalid is set', async () => {
  const html = await render(h =>
    h.div(
      Textarea(h, {
        value: '',
        id: 'kept',
        element: h.textarea.attr('aria-invalid', 'true'),
      }),
      Textarea(h, {
        value: '',
        id: 'valid',
        invalid: false,
        element: h.textarea.attr('aria-invalid', 'true'),
      }),
      Textarea(h, { value: '', id: 'plain' }),
    ),
  )
  assert.match(html, /<textarea(?=[^>]*id="kept")[^>]*aria-invalid="true"/)
  assert.match(html, /<textarea(?=[^>]*id="valid")[^>]*aria-invalid="false"/)
  assert.match(html, /<textarea(?=[^>]*id="plain")(?![^>]*aria-invalid=)[^>]*>/)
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

test('Combobox renders custom items, invalid state and InputGroup control', async () => {
  const { Combobox } = await import('../src/ui/combobox')
  const html = await render(h =>
    h.div(
      Combobox(h, {
        key: 'countries',
        label: 'Country',
        invalid: true,
        inInputGroup: true,
        renderItem: item => h.strong.children(item.label.toUpperCase()),
        props: {
          items: [{ value: 'fr', label: 'France' }],
          value: null,
          autoHighlight: true,
        },
        onEmit: { Picked: () => undefined },
      }),
    ),
  )
  assert.match(html, /<input[^>]*aria-invalid="true"/)
  assert.match(html, /data-slot="input-group-control"[^>]*data-invalid/)
  assert.match(html, /style="display:\s*contents/)
})

test('a focusable disabled Button keeps pointer events for tooltips', async () => {
  const html = await render(h =>
    Button(h, {
      disabled: true,
      focusableWhenDisabled: true,
      children: 'Unavailable',
    }),
  )
  assert.match(html, /<button[^>]*aria-disabled="true"/)
  assert.match(html, /data-disabled:not-aria-disabled:pointer-events-none/)
  assert.doesNotMatch(html, /\sdata-disabled:pointer-events-none/)
})
