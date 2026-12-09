import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { View } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { HtmlLocator, HtmlPlay } from 'effect/ui/html/testing'
import { TestHost } from 'effect/ui/testing'
import { Effect, Schema } from 'effect'

import { Lightbox, type LightboxProps } from '../src/ui/lightbox'
// The styled Thumbnail imports its stylesheet, which Node cannot load.
import { ThumbnailBehavior as Thumbnail } from '../src/behaviors/thumbnail'

/* Thumbnail and Lightbox name their controls in English unless the caller
   passes its own texts, as a German consumer does here. */

const render = (view: (h: Html.H<'Picked'>) => View.Content<'Picked', never>) =>
  Effect.runPromise(
    HtmlServer.renderToHtml(
      Html.component({
        name: 'MediaLabelsFixture',
        model: Schema.Null,
        message: Schema.Literal('Picked'),
      }).make({ init: () => null, update: $ => $.model, view }),
      {},
    ),
  ).then(({ html }) => html)

const photos = [
  { src: '/a.jpg', alt: 'Vorher' },
  { src: '/b.jpg', alt: '' },
  { src: '/c.jpg', alt: 'Nachher' },
]

const german = {
  closeLabel: 'Schließen',
  previousLabel: 'Vorheriges Foto',
  nextLabel: 'Nächstes Foto',
  fallbackLabel: 'Fotoansicht',
  counterText: (position: number, count: number) =>
    `Foto ${position} von ${count}`,
  zoomInLabel: 'Vergrößern. Doppelklick oder Eingabetaste.',
  zoomOutLabel: 'Verkleinern. Mit Pfeiltasten oder Ziehen verschieben.',
}

const lightbox = (
  h: Html.H<'Picked'>,
  index: number,
  labels: Partial<LightboxProps<'Picked'>> = {},
) =>
  Lightbox(h, {
    ...labels,
    key: `viewer-${index}`,
    props: { defaultOpen: true, defaultIndex: index },
    media: photos,
    hasZoom: true,
  })

test('Thumbnail names its buttons in English by default', async () => {
  const html = await render(h =>
    h.div.children(
      Thumbnail(h, {
        src: '/a.jpg',
        alt: 'Before',
        onClick: 'Picked',
        onRemove: 'Picked',
      }),
      Thumbnail(h, { onClick: 'Picked' }),
    ),
  )
  assert.match(html, /aria-label="Open Before"/)
  assert.match(html, /aria-label="Remove Before"/)
  assert.match(html, /role="group"[^>]*aria-label="Thumbnail"/)
  assert.match(html, /aria-label="Open Thumbnail"/)
})

test('Thumbnail takes its own names for the group and buttons', async () => {
  const labels = {
    fallbackLabel: 'Vorschaubild',
    openLabel: (name: string) => `Foto öffnen: ${name}`,
    removeLabel: (name: string) => `Foto löschen: ${name}`,
  }
  const html = await render(h =>
    h.div.children(
      Thumbnail(h, {
        ...labels,
        src: '/a.jpg',
        alt: 'Vorher',
        label: 'a.jpg',
        onClick: 'Picked',
        onRemove: 'Picked',
      }),
      Thumbnail(h, { ...labels, onClick: 'Picked' }),
    ),
  )
  assert.match(html, /aria-label="Foto öffnen: a\.jpg — Vorher"/)
  assert.match(html, /aria-label="Foto löschen: a\.jpg — Vorher"/)
  assert.match(html, /role="group"[^>]*aria-label="Vorschaubild"/)
  assert.match(html, /aria-label="Foto öffnen: Vorschaubild"/)
  assert.doesNotMatch(html, /Open |Remove |"Thumbnail"/)
})

test('Lightbox names its controls in English by default', async () => {
  const html = await render(h => h.div.children(lightbox(h, 0), lightbox(h, 1)))
  assert.match(html, /aria-label="Close"/)
  assert.match(html, /aria-label="Previous image"/)
  assert.match(html, /aria-label="Next image"/)
  assert.match(
    html,
    /aria-label="Zoom in\. Double-click or press Enter to zoom\."/,
  )
  assert.match(html, /data-slot="lightbox-counter"[^>]*>1 \/ 3</)
  assert.match(html, /data-slot="lightbox-counter"[^>]*>2 \/ 3</)
  assert.match(html, /<h2[^>]*>Media viewer<\/h2>/)
})

test('Lightbox takes its own names, counter and title', async () => {
  const html = await render(h =>
    h.div.children(lightbox(h, 0, german), lightbox(h, 1, german)),
  )
  assert.match(html, /aria-label="Schließen"/)
  assert.match(html, /aria-label="Vorheriges Foto"/)
  assert.match(html, /aria-label="Nächstes Foto"/)
  assert.match(
    html,
    /aria-label="Vergrößern\. Doppelklick oder Eingabetaste\."/,
  )
  assert.match(html, /data-slot="lightbox-counter"[^>]*>Foto 1 von 3</)
  assert.match(html, /data-slot="lightbox-counter"[^>]*>Foto 2 von 3</)
  assert.match(html, /<h2[^>]*>Fotoansicht<\/h2>/)
  assert.doesNotMatch(html, /Close|Previous|Next|Zoom|Media viewer| \/ 3/)
})

test('Lightbox names the zoomed image with its own zoom-out text', () =>
  Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const Fixture = Html.component({
          name: 'MediaLabelsZoomFixture',
          model: Schema.Null,
          message: Schema.Literal('Picked'),
        }).make({
          init: () => null,
          update: $ => $.model,
          view: h => h.div.children(lightbox(h, 0, german)),
        })
        const play = yield* HtmlPlay.make(Fixture, {})
        const image = HtmlLocator.role('button', { name: german.zoomInLabel })
        yield* play.expect(image).toHaveAttribute('aria-pressed', 'false')
        yield* play.keydown(image, 'Enter')
        yield* play
          .expect(HtmlLocator.role('button', { name: german.zoomOutLabel }))
          .toHaveAttribute('aria-pressed', 'true')
      }),
    ).pipe(Effect.provide(TestHost.layer())),
  ))
