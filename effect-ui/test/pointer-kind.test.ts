import assert from 'node:assert/strict'
import { test } from 'node:test'

import { UiSchema } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { TestMediaQueries } from 'effect/ui/html/testing'
import { TestHost } from 'effect/ui/testing'
import { Effect, Layer, Schema } from 'effect'

import {
  canHover,
  init,
  PointerKind,
  pointerKindOf,
  PointerKindBehavior,
  read,
} from '../src/behaviors/pointer-kind'

const Fixture = Html.component({
  name: 'PointerKindFixture',
  props: Schema.Struct({ hint: Schema.NullOr(Schema.String) }),
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: h =>
    PointerKindBehavior(h, {
      props: { initial: pointerKindOf(h.props.hint) },
      view: kind =>
        h.div.children(
          h.p.attr('data-pointer', kind.pointer).children(kind.pointer),
          h.p.children(kind.canHover ? 'Hover to open' : 'Tap to open'),
        ),
    }),
})

const Message = UiSchema.TaggedEnum({ Changed: PointerKind.fields })

/* Keeps every `Changed` event, to check what reaches the parent. */
const Parent = Html.component({
  name: 'PointerKindParent',
  model: Schema.Array(PointerKind),
  message: Message,
}).make({
  init: () => [],
  update: {
    Changed: ($, { _tag: _, ...kind }) => [...$.model, kind],
  },
  view: h =>
    PointerKindBehavior(h, {
      props: { initial: pointerKindOf('?1') },
      onEmit: { Changed: Message.Changed },
      view: kind => h.p.children(kind.pointer),
    }),
})

test('read maps media features to pointer precision and hover', () => {
  const matching = new Set([
    '(pointer: coarse)',
    '(hover: none)',
    '(any-pointer: fine)',
    '(any-hover: hover)',
  ])
  assert.deepEqual(
    read(query => ({ matches: matching.has(query) })),
    { pointer: 'coarse', hover: 'none', anyPointer: 'fine', anyHover: 'hover' },
  )
  assert.deepEqual(
    read(() => ({ matches: false })),
    init(),
  )
})

test('pointerKindOf seeds the primary pointer from a mobile client hint', () => {
  assert.deepEqual(pointerKindOf(' ?1 '), { pointer: 'coarse', hover: 'none' })
  assert.deepEqual(pointerKindOf('?0'), { pointer: 'fine', hover: 'hover' })
  assert.deepEqual(pointerKindOf(null), {})
  assert.equal(canHover(init(pointerKindOf('?0'))), true)
  assert.equal(canHover(init()), false, 'unknown is not hover support')
})

test('the server renders the seed', async () => {
  const seeded = await Effect.runPromise(
    HtmlServer.renderToHtml(Fixture, { hint: '?1' }),
  )
  assert.match(seeded.html, /data-pointer="coarse"/)
  assert.match(seeded.html, /Tap to open/)
  const unseeded = await Effect.runPromise(
    HtmlServer.renderToHtml(Fixture, { hint: null }),
  )
  assert.match(unseeded.html, /data-pointer="unknown"/)
})

test('PointerKindBehavior follows the media queries live', () =>
  Effect.gen(function* () {
    yield* TestMediaQueries.set('(pointer: fine)', true)
    yield* TestMediaQueries.set('(hover: hover)', true)
    const root = yield* TestHost.mount(Parent, {})
    yield* TestHost.settle
    assert.deepEqual(root.model(), [
      {
        pointer: 'fine',
        hover: 'hover',
        anyPointer: 'unknown',
        anyHover: 'unknown',
      },
    ])

    // Unplugging the mouse flips four queries.
    yield* TestMediaQueries.set('(pointer: fine)', false)
    yield* TestMediaQueries.set('(pointer: coarse)', true)
    yield* TestMediaQueries.set('(hover: hover)', false)
    yield* TestMediaQueries.set('(hover: none)', true)
    yield* TestHost.settle
    assert.deepEqual(root.model()?.at(-1), {
      pointer: 'coarse',
      hover: 'none',
      anyPointer: 'unknown',
      anyHover: 'unknown',
    })

    // A query that changes nothing sends nothing.
    const sent = root.model()?.length
    yield* TestMediaQueries.set('(pointer: none)', true)
    yield* TestHost.settle
    assert.equal(root.model()?.length, sent)
  }).pipe(
    Effect.provide(Layer.merge(TestHost.layer(), TestMediaQueries.layer)),
    Effect.scoped,
    Effect.runPromise,
  ))
