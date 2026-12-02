import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Component, Mount } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { HtmlScene } from 'effect/ui/html/testing'
import { VirtualKeyboard } from 'effect/ui/kit'
import { Locator } from 'effect/ui/testing'
import { Effect, Schema } from 'effect'

import {
  AvoidKeyboard,
  AvoidKeyboardBehavior,
  AvoidKeyboardEvents,
  coveredPixels,
  cssLength,
  lengthOf,
  parseTranslate,
  restingBox,
} from '../src/behaviors/avoid-keyboard'

const closed: VirtualKeyboard.Sample = {
  layoutWidth: 400,
  layoutHeight: 800,
  visualWidth: 400,
  visualHeight: 800,
  visualTop: 0,
  scale: 1,
  smallViewportHeight: 800,
  android: false,
  focused: true,
}

const bandOf = (sample: Partial<VirtualKeyboard.Sample>) =>
  VirtualKeyboard.step(VirtualKeyboard.initialState(closed), {
    ...closed,
    ...sample,
  }).band

const footer = (h: Html.H<never>) =>
  AvoidKeyboardBehavior(h, {
    view: avoid =>
      avoid
        .root(h.footer.attr('data-testid', 'footer'))
        .children(
          h.code.children(`data-keyboard: ${String(avoid.keyboard)}`),
          h.span.children(`lift: ${String(avoid.lift)}`),
        ),
  })

const Page = Html.component({
  name: 'AvoidKeyboardPage',
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: footer,
})

const MountOnly = Html.component({
  name: 'AvoidKeyboardMountOnly',
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: h =>
    h.footer
      .onMount(AvoidKeyboard().pipe(Mount.map(() => Component.noop)))
      .children('Ready to send'),
})

test('CSS lengths and translates round-trip', () => {
  assert.deepEqual(lengthOf('calc(50% - 12px)'), { percent: 50, px: -12 })
  assert.deepEqual(lengthOf('1.5e1px'), { percent: 0, px: 15 })
  assert.equal(cssLength({ percent: 0, px: -40 }), '-40px')
  assert.equal(cssLength({ percent: -50, px: -40 }), 'calc(-50% - 40px)')
  assert.deepEqual(parseTranslate('none'), {
    x: '0px',
    y: { percent: 0, px: 0 },
    z: undefined,
  })
  assert.deepEqual(parseTranslate('calc(10% + 2px) -8px 3px'), {
    x: 'calc(10% + 2px)',
    y: { percent: 0, px: -8 },
    z: '3px',
  })
})

test('restingBox undoes the lift the element shows now', () => {
  const box = { top: 660, bottom: 700, height: 40 }
  assert.deepEqual(
    restingBox(box, { percent: 0, px: 0 }, { percent: 0, px: -100 }),
    { top: 760, bottom: 800, height: 40 },
  )
  assert.deepEqual(
    restingBox(box, { percent: -50, px: 0 }, { percent: -50, px: -100 }),
    { top: 760, bottom: 800, height: 40 },
  )
})

test('coveredPixels lifts only what the kit band hides', () => {
  assert.equal(bandOf({}), null, 'no keyboard is up')
  assert.equal(coveredPixels({ top: 760, bottom: 800 }, bandOf({})), 0)

  // iOS: the visual viewport shrinks over a layout viewport that stays.
  const band = bandOf({ visualHeight: 500 })
  assert.deepEqual(band, { top: 0, bottom: 500, inset: 300, resizing: false })
  assert.equal(coveredPixels({ top: 760, bottom: 800 }, band), 300)
  assert.equal(coveredPixels({ top: 400, bottom: 480 }, band), 0)
  assert.equal(coveredPixels({ top: 450, bottom: 530 }, band), 30)
  assert.equal(
    coveredPixels({ top: 900, bottom: 940 }, band),
    0,
    'a box below the layout viewport stays put',
  )
  assert.equal(
    coveredPixels({ top: 760, bottom: 900 }, band),
    300,
    'only the part inside the layout viewport counts',
  )

  // The page scrolled the visual viewport down while the keyboard is up.
  const scrolled = bandOf({ visualHeight: 500, visualTop: 200 })
  assert.equal(coveredPixels({ top: 760, bottom: 800 }, scrolled), 100)

  // The layout viewport follows the keyboard: nothing fixed is covered.
  const follows = bandOf({
    layoutHeight: 500,
    visualHeight: 500,
    smallViewportHeight: 500,
    android: true,
  })
  assert.equal(coveredPixels({ top: 460, bottom: 500 }, follows), 0)
})

test('the server renders the root without a keyboard', async () => {
  const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Page, {}))
  assert.match(html, /<footer[^>]*data-testid="footer"/)
  assert.doesNotMatch(html, /data-keyboard=/)
  assert.match(html, /data-keyboard: false/)
  assert.match(html, /lift: 0/)
  const mountOnly = await Effect.runPromise(
    HtmlServer.renderToHtml(MountOnly, {}),
  )
  assert.match(mountOnly.html, /<footer[^>]*>Ready to send<\/footer>/)
})

test('AvoidKeyboardBehavior reports the mount’s keyboard and lift', () =>
  Effect.gen(function* () {
    const scene = yield* HtmlScene.make(
      AvoidKeyboardBehavior,
      {},
      {
        elements: Html.vocabulary,
        view: (avoid, h) =>
          avoid
            .root(h.footer)
            .children(
              h.code.children(`data-keyboard: ${String(avoid.keyboard)}`),
            ),
      },
    )
    scene
      .expectMount(AvoidKeyboard())
      .expect(Locator.text('data-keyboard: false'))
      .toExist()
      .mounted(AvoidKeyboard, { keyboard: true, lift: 120 })
      .emitted(AvoidKeyboardEvents.Changed({ keyboard: true, lift: 120 }))
      .parts(parts => {
        assert.equal(parts.keyboard, true)
        assert.equal(parts.lift, 120)
      })
      .expect(Locator.text('data-keyboard: true'))
      .toExist()
      // The same values again change nothing.
      .mounted(AvoidKeyboard, { keyboard: true, lift: 120 })
  }).pipe(Effect.scoped, Effect.runPromise))
