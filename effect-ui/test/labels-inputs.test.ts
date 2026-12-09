import assert from 'node:assert/strict'
import { test } from 'node:test'

import { UiSchema, type View } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { HtmlLocator, HtmlPlay } from 'effect/ui/html/testing'
import { Locator, TestHost } from 'effect/ui/testing'
import { Effect, Redacted, Schema, type Scope } from 'effect'

import { BreadcrumbBehavior as Breadcrumb } from '../src/behaviors/breadcrumb'
import { FileInputBehavior as FileInput } from '../src/behaviors/file-input'
import { validateFileLimits } from '../src/behaviors/file-input'
import { StatBehavior as Stat } from '../src/behaviors/stat'
import { TokenBehavior as Token } from '../src/behaviors/token'
import { Banner, defaultBannerLabels } from '../src/ui/banner'
import { Carousel, defaultCarouselLabels } from '../src/ui/carousel'
import { CodeBlock, defaultCodeBlockLabels } from '../src/ui/code-block'
import { ColorPicker, defaultColorPickerLabels } from '../src/ui/color-picker'
import { DateRangeInput } from '../src/ui/date-range-input'
import { InputOtp } from '../src/ui/input-otp'
import { ListInput, defaultListInputLabels } from '../src/ui/list-input'
import { LogStream, defaultLogStreamLabels } from '../src/ui/log-stream'
import { Markdown } from '../src/ui/markdown'
import { MultiSelector } from '../src/ui/multi-selector'
import { ResizableGroup } from '../src/ui/resizable'
import { Stepper } from '../src/ui/stepper'
import { Timestamp } from '../src/ui/timestamp'
import { Tokenizer } from '../src/ui/tokenizer'
import {
  TransferList,
  defaultTransferListLabels,
} from '../src/ui/transfer-list'
import { TreeList, defaultTreeListLabels } from '../src/ui/tree-list'

/* The input, picker and list building blocks name, announce and show their
   texts in English unless the caller passes its own, as a German consumer
   does here. Functions receive the values their text needs. */

const render = (view: (h: Html.H<'Noop'>) => View.Content<'Noop', never>) =>
  Effect.runPromise(
    HtmlServer.renderToHtml(
      Html.component({
        name: 'LabelsInputsFixture',
        model: Schema.Null,
        message: Schema.Literal('Noop'),
      }).make({ init: () => null, update: $ => $.model, view }),
      {},
    ),
  ).then(({ html }) => html)

const inHost = <E>(
  steps: Effect.Effect<void, E, TestHost.TestHost | Scope.Scope>,
) =>
  Effect.runPromise(Effect.scoped(steps).pipe(Effect.provide(TestHost.layer())))

/** Records the arguments a text function gets, and answers in German. */
const recorder = <Args>(text: (args: Args) => string) => {
  const calls: Args[] = []
  return {
    calls,
    text: (args: Args) => {
      calls.push(args)
      return text(args)
    },
  }
}

// Carousel --------------------------------------------------------------

const slides = ['a', 'b', 'c'].map(key => ({ key, content: key }))

test('Carousel describes itself and its slides in English by default', async () => {
  const html = await render(h => Carousel(h, { id: 'gallery', items: slides }))
  assert.match(html, /role="region"[^>]*aria-roledescription="carousel"/)
  assert.match(
    html,
    /aria-roledescription="carousel"[^>]*aria-label="Carousel"/,
  )
  assert.match(html, /aria-roledescription="slide"[^>]*aria-label="1 of 3"/)
  assert.match(html, /aria-label="3 of 3"/)
  assert.match(html, /aria-label="Previous slide"/)
  assert.match(html, /aria-label="Next slide"/)
  assert.match(html, /role="status"[^>]*>Position 1 of 3</)
  assert.equal(
    defaultCarouselLabels.slideLabel({ position: 2, count: 3 }),
    '2 of 3',
  )
})

test('Carousel takes its own role descriptions, names and status', async () => {
  const slide = recorder(
    ({ position, count }: { position: number; count: number }) =>
      `Folie ${position} von ${count}`,
  )
  const status = recorder(
    ({ position, count }: { position: number; count: number }) =>
      `Bild ${position} von ${count}`,
  )
  const html = await render(h =>
    Carousel(h, {
      id: 'gallery',
      items: slides,
      label: 'Galerie',
      previousLabel: 'Vorherige Folie',
      nextLabel: 'Nächste Folie',
      roleDescriptionLabel: 'Karussell',
      slideRoleDescriptionLabel: 'Folie',
      slideLabel: slide.text,
      statusText: status.text,
    }),
  )
  assert.match(
    html,
    /aria-roledescription="Karussell"[^>]*aria-label="Galerie"/,
  )
  assert.match(
    html,
    /aria-roledescription="Folie"[^>]*aria-label="Folie 1 von 3"/,
  )
  assert.match(html, /aria-label="Vorherige Folie"/)
  assert.match(html, /aria-label="Nächste Folie"/)
  assert.match(html, /role="status"[^>]*>Bild 1 von 3</)
  assert.deepEqual(slide.calls, [
    { position: 1, count: 3 },
    { position: 2, count: 3 },
    { position: 3, count: 3 },
  ])
  assert.deepEqual(status.calls, [{ position: 1, count: 3 }])
  assert.doesNotMatch(
    html,
    /roledescription="(carousel|slide)"| of 3|Previous|Next|Position/,
  )
})

// Color Picker ----------------------------------------------------------

const presets = [{ label: 'Rot', value: '#ff0000' }]

test('Color Picker names its controls in English by default', async () => {
  const html = await render(h =>
    ColorPicker(h, {
      id: 'brand',
      inline: true,
      presets,
      props: { defaultValue: '#336699', disabled: false },
    }),
  )
  assert.match(html, /aria-label="Saturation and brightness"/)
  assert.match(html, /aria-valuetext="Saturation 67%, brightness 60%"/)
  assert.match(html, /aria-label="Hue"/)
  assert.match(html, /aria-label="Opacity"/)
  assert.match(html, /aria-label="Color format"/)
  assert.match(html, /aria-label="Color value"/)
  assert.match(html, /role="group" aria-label="Color presets"/)
  assert.match(html, /data-slot="color-picker-hue"/)
  assert.match(html, /data-slot="color-picker-alpha"/)
  assert.equal(defaultColorPickerLabels.invalidText, 'Enter a valid color.')
})

test('Color Picker takes its own names and value text', async () => {
  const valueText = recorder(
    ({ saturation, brightness }: { saturation: number; brightness: number }) =>
      `Sättigung ${saturation} %, Helligkeit ${brightness} %`,
  )
  const html = await render(h =>
    h.div.children(
      ColorPicker(h, {
        id: 'brand',
        inline: true,
        presets,
        props: { defaultValue: '#336699' },
        areaLabel: 'Sättigung und Helligkeit',
        areaValueText: valueText.text,
        hueLabel: 'Farbton',
        alphaLabel: 'Deckkraft',
        formatLabel: 'Farbformat',
        valueLabel: 'Farbwert',
        presetsLabel: 'Farbvorlagen',
      }),
      ColorPicker(h, {
        id: 'accent',
        label: 'Akzent',
        triggerVariant: 'button',
        triggerText: 'Farbe wählen',
        props: {},
      }),
    ),
  )
  assert.match(html, /aria-label="Sättigung und Helligkeit"/)
  assert.match(html, /aria-valuetext="Sättigung 67 %, Helligkeit 60 %"/)
  assert.deepEqual(valueText.calls, [{ saturation: 67, brightness: 60 }])
  assert.match(html, /aria-label="Farbton"/)
  assert.match(html, /aria-label="Deckkraft"/)
  assert.match(html, /aria-label="Farbformat"/)
  assert.match(html, /aria-label="Farbwert"/)
  assert.match(html, /aria-label="Farbvorlagen"/)
  assert.match(html, /data-slot="color-picker-hue"/)
  assert.match(html, /aria-label="Akzent, #ff0000"/)
  assert.match(html, /Farbe wählen/)
  assert.doesNotMatch(
    html,
    /Saturation|Hue|Opacity|Color format|Color value|presets|Pick a color/,
  )
})

test('Color Picker reports an invalid value with its own message', () => {
  const Fixture = Html.component({
    name: 'ColorPickerInvalidFixture',
    model: Schema.Null,
    message: Schema.Never,
  }).make({
    init: () => null,
    update: $ => $.model,
    view: h =>
      h.div.children(
        ColorPicker(h, {
          id: 'brand',
          inline: true,
          props: {},
          invalidText: 'Bitte eine gültige Farbe eingeben.',
        }),
      ),
  })
  return inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Fixture, {})
      const field = Locator.attr('data-slot', 'color-picker-value')
      yield* play.type(field, 'kein Wert')
      yield* play.keydown(field, 'Enter')
      yield* play
        .expect(HtmlLocator.role('status'))
        .toHaveText('Bitte eine gültige Farbe eingeben.')
    }),
  )
})

// Code Block ------------------------------------------------------------

const longCode = Array.from({ length: 12 }, (_, line) => `line ${line}`).join(
  '\n',
)

test('Code Block names its controls in English by default', async () => {
  const html = await render(h =>
    CodeBlock(h, {
      id: 'snippet',
      props: { code: longCode, defaultCollapsed: true },
      collapsible: true,
    }),
  )
  assert.match(html, /aria-label="Copy code"/)
  assert.match(
    html,
    /role="group"[^>]*aria-label="Code"|aria-label="Code"[^>]*role="group"/,
  )
  assert.match(html, />Show code</)
  assert.equal(defaultCodeBlockLabels.hideCodeLabel, 'Hide code')
})

const germanCode = {
  copyLabel: 'Code kopieren',
  copiedLabel: 'Kopiert',
  copyFailedLabel: 'Kopieren nicht möglich',
  showCodeLabel: 'Code zeigen',
  hideCodeLabel: 'Code verbergen',
  codeLabel: 'Quelltext',
}

test('Code Block takes its own names and toggle texts', async () => {
  const html = await render(h =>
    h.div.children(
      CodeBlock(h, {
        ...germanCode,
        id: 'collapsed',
        props: { code: longCode, defaultCollapsed: true },
        collapsible: true,
      }),
      CodeBlock(h, {
        ...germanCode,
        id: 'open',
        props: { code: longCode },
        collapsible: true,
      }),
    ),
  )
  assert.match(html, /aria-label="Code kopieren"/)
  assert.match(html, /aria-label="Quelltext"/)
  assert.match(html, />Code zeigen</)
  assert.match(html, />Code verbergen</)
  assert.doesNotMatch(html, /Copy|Show code|Hide code|"Code"/)
})

test('Code Block announces a refused copy with its own text', () => {
  const Fixture = Html.component({
    name: 'CodeBlockCopyFixture',
    model: Schema.Null,
    message: Schema.Never,
  }).make({
    init: () => null,
    update: $ => $.model,
    view: h =>
      h.div.children(
        CodeBlock(h, { ...germanCode, id: 'snippet', props: { code: 'x' } }),
      ),
  })
  return inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Fixture, {})
      yield* play.click(Locator.attr('data-slot', 'code-block-copy'))
      yield* play
        .expect(Locator.attr('aria-live', 'polite'))
        .toHaveText('Kopieren nicht möglich')
    }),
  )
})

// Timestamp -------------------------------------------------------------

test('Timestamp formats in English unless it gets a locale', async () => {
  const value = '2026-03-05T12:00:00Z'
  const html = await render(h =>
    h.div.children(
      Timestamp(h, {
        id: 'english',
        tooltip: false,
        props: { value, format: 'date_long', timeZone: 'UTC' },
      }),
      Timestamp(h, {
        id: 'german',
        tooltip: false,
        props: { value, format: 'date_long', timeZone: 'UTC', locale: 'de' },
      }),
      Timestamp(h, {
        id: 'relative',
        tooltip: false,
        props: {
          value,
          now: Date.parse('2026-03-05T15:00:00Z'),
          locale: 'de',
        },
      }),
    ),
  )
  assert.match(html, /March 5, 2026/)
  assert.match(html, /5\. März 2026/)
  assert.match(html, /vor 3 Stunden/)
})

test('Timestamp names the copy buttons of its tooltip with its own texts', () => {
  const copy = recorder(
    ({ label }: { label: string | undefined }) =>
      `${label ?? 'Zeitstempel'} kopieren`,
  )
  const Fixture = Html.component({
    name: 'TimestampCopyFixture',
    model: Schema.Null,
    message: Schema.Never,
  }).make({
    init: () => null,
    update: $ => $.model,
    view: h =>
      h.div.children(
        Timestamp(h, {
          id: 'stamp',
          props: { value: '2026-03-05T12:00:00Z', format: 'date' },
          tooltipEntries: [
            { isCopyable: true },
            { label: 'UTC', timezoneID: 'UTC', isCopyable: true },
          ],
          copyLabel: copy.text,
          copiedLabel: 'Kopiert',
          copyFailedLabel: 'Kopieren nicht möglich',
        }),
      ),
  })
  return inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Fixture, {})
      yield* play.click(HtmlLocator.role('button'))
      yield* play
        .expect(HtmlLocator.role('button', { name: 'Zeitstempel kopieren' }))
        .toExist()
      const utc = HtmlLocator.role('button', { name: 'UTC kopieren' })
      yield* play.click(utc)
      yield* play
        .expect(HtmlLocator.role('status'))
        .toHaveText('Kopieren nicht möglich')
      assert.deepEqual(copy.calls.slice(0, 2), [
        { label: undefined },
        { label: 'UTC' },
      ])
    }),
  )
})

// Banner ----------------------------------------------------------------

test('Banner names its toggle in English unless it gets its own texts', async () => {
  const banner = (h: Html.H<'Noop'>, labels: object) =>
    Banner(h, {
      ...labels,
      id: `banner-${Object.keys(labels).length}`,
      title: 'Wartung',
      status: 'info',
      dismissible: true,
      children: 'Details',
    })
  const english = await render(h => banner(h, {}))
  assert.match(english, /aria-label="Show more"/)
  assert.match(english, /aria-label="Dismiss banner"/)
  assert.equal(defaultBannerLabels.lessLabel, 'Show less')
  const german = await render(h =>
    banner(h, {
      moreLabel: 'Mehr zeigen',
      lessLabel: 'Weniger zeigen',
      dismissLabel: 'Hinweis schließen',
    }),
  )
  assert.match(german, /aria-label="Mehr zeigen"/)
  assert.match(german, /aria-label="Hinweis schließen"/)
  assert.doesNotMatch(german, /Show|Dismiss/)
})

// Stepper ---------------------------------------------------------------

test('Stepper marks optional steps in English unless it gets its own marker', async () => {
  const stepper = (h: Html.H<'Noop'>, id: string, labels: object) =>
    Stepper(h, {
      ...labels,
      id,
      activeStep: 0,
      steps: [
        { key: 'a', label: 'Adresse' },
        { key: 'b', label: 'Notiz', optional: true },
      ],
    })
  const html = await render(h =>
    h.div.children(
      stepper(h, 'english', {}),
      stepper(h, 'german', {
        optionalLabel: '(freiwillig)',
        label: 'Schritte',
      }),
    ),
  )
  assert.match(html, /Notiz<!--[^>]*--> \(optional\)|Notiz \(optional\)/)
  assert.match(html, /Notiz<!--[^>]*--> \(freiwillig\)|Notiz \(freiwillig\)/)
  assert.match(html, /aria-label="Progress"/)
  assert.match(html, /aria-label="Schritte"/)
})

// Tree List -------------------------------------------------------------

const TreeMessage = UiSchema.TaggedEnum({ Noop: {} })
const treeFixture = (labels: object) =>
  Html.component({
    name: 'TreeListLabelsFixture',
    model: Schema.Null,
    message: TreeMessage,
  }).make({
    init: () => null,
    update: $ => $.model,
    view: h =>
      h.div.children(
        TreeList(h, {
          ...labels,
          ariaLabel: 'Ordner',
          props: {
            id: 'folders',
            reorderable: true,
            items: [
              {
                id: 'docs',
                label: 'Dokumente',
                children: [{ id: 'cv', label: 'Lebenslauf' }],
              },
              { id: 'photos', label: 'Fotos' },
            ],
          },
          onEmit: {
            Selected: () => undefined,
            Expanded: () => undefined,
            Reordered: () => undefined,
          },
        }),
      ),
  })

test('Tree List names its controls and announces reordering in English by default', () =>
  inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(treeFixture({}), {})
      const tree = HtmlLocator.role('tree')
      yield* play
        .expect(Locator.attr('data-slot', 'tree-list-toggle'))
        .toHaveAttribute('aria-label', 'Expand')
      yield* play
        .expect(Locator.attr('title', 'Drag to reorder'))
        .toHaveCount(2)
      yield* play
        .expect(Locator.attr('id', 'folders-instructions'))
        .toHaveText(defaultTreeListLabels.instructionsText)
      const live = Locator.attr('aria-live', 'polite')
      yield* play.keydown(tree, ' ', { shift: true })
      yield* play.expect(live).toHaveText(defaultTreeListLabels.grabbedText)
      yield* play.keydown(tree, 'ArrowUp')
      yield* play
        .expect(live)
        .toHaveText('Cannot move farther in that direction.')
      yield* play.keydown(tree, 'Escape')
      yield* play.expect(live).toHaveText('Reordering cancelled.')
    }),
  ))

test('Tree List takes its own names, instructions and announcements', () =>
  inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(
        treeFixture({
          expandLabel: 'Aufklappen',
          collapseLabel: 'Zuklappen',
          dragLabel: 'Zum Verschieben ziehen',
          instructionsText: 'Umschalt und Leertaste greifen ein Element.',
          grabbedText: 'Gegriffen.',
          movedText: 'Verschoben.',
          blockedText: 'Weiter geht es nicht.',
          droppedText: 'Abgelegt.',
          cancelledText: 'Abgebrochen.',
        }),
        {},
      )
      const tree = HtmlLocator.role('tree')
      const toggle = Locator.attr('data-slot', 'tree-list-toggle')
      yield* play.expect(toggle).toHaveAttribute('aria-label', 'Aufklappen')
      yield* play.click(toggle)
      yield* play.expect(toggle).toHaveAttribute('aria-label', 'Zuklappen')
      yield* play
        .expect(Locator.attr('title', 'Zum Verschieben ziehen'))
        .toHaveCount(3)
      yield* play
        .expect(Locator.attr('id', 'folders-instructions'))
        .toHaveText('Umschalt und Leertaste greifen ein Element.')
      const live = Locator.attr('aria-live', 'polite')
      yield* play.keydown(tree, ' ', { shift: true })
      yield* play.expect(live).toHaveText('Gegriffen.')
      yield* play.keydown(tree, 'ArrowUp')
      yield* play.expect(live).toHaveText('Weiter geht es nicht.')
      yield* play.keydown(tree, 'ArrowDown')
      yield* play.expect(live).toHaveText('Verschoben.')
      yield* play.keydown(tree, 'Enter')
      yield* play.expect(live).toHaveText('Abgelegt.')
      yield* play.keydown(tree, ' ', { shift: true })
      yield* play.keydown(tree, 'Escape')
      yield* play.expect(live).toHaveText('Abgebrochen.')
    }),
  ))

// List Input ------------------------------------------------------------

const ListMessage = UiSchema.TaggedEnum({
  Changed: { value: Schema.Array(Schema.String) },
})
const listFixture = (labels: object) =>
  Html.component({
    name: 'ListInputLabelsFixture',
    model: Schema.Array(Schema.String),
    message: ListMessage,
  }).make({
    init: () => ['Anna', 'Ben'],
    update: (_, { value }) => value,
    view: (h, value) =>
      h.div.children(
        ListInput(h, {
          ...labels,
          id: 'people',
          label: 'Personen',
          optional: true,
          reorderable: true,
          value,
          getItemKey: item => item,
          createItem: () => `Neu ${value.length + 1}`,
          columns: [
            {
              key: 'name',
              header: 'Name',
              renderInput: ({ item, label }) =>
                h.input.attrs({ value: item, 'aria-label': label }),
            },
          ],
          onChange: next => ListMessage.Changed({ value: next }),
        }),
      ),
  })

test('List Input names its controls and announces changes in English by default', () =>
  inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(listFixture({}), {})
      yield* play
        .expect(HtmlLocator.role('button', { name: 'Remove item 2' }))
        .toExist()
      yield* play
        .expect(HtmlLocator.role('button', { name: 'Reorder item 1' }))
        .toExist()
      yield* play.expect(HtmlLocator.label('Name, item 1')).toExist()
      yield* play
        .expect(Locator.attr('data-slot', 'list-input-add'))
        .toHaveText('Add item')
      const live = Locator.attr('aria-live', 'assertive')
      yield* play.click(Locator.attr('data-slot', 'list-input-add'))
      yield* play.expect(live).toHaveText('Added item 3.')
      const first = HtmlLocator.role('button', { name: 'Reorder item 1' })
      yield* play.keydown(first, 'ArrowUp')
      yield* play.expect(live).toHaveText('This item is already first.')
      yield* play.click(first)
      yield* play
        .expect(live)
        .toHaveText(
          defaultListInputLabels.grabbedText({ item: 'item', position: 1 }),
        )
    }),
  ))

test('List Input takes its own names and announcements with their values', () => {
  const removed = recorder(
    ({ item, position }: { item: string; position: number }) =>
      `${item} ${position} entfernt.`,
  )
  const moved = recorder(
    ({
      item,
      position,
      count,
    }: {
      item: string
      position: number
      count: number
    }) => `${item} an Stelle ${position} von ${count}.`,
  )
  const labels = {
    itemName: 'Person',
    optionalLabel: '(freiwillig)',
    itemLabel: ({ item, position }: { item: string; position: number }) =>
      `${item} Nr. ${position}`,
    reorderLabel: ({ item, position }: { item: string; position: number }) =>
      `${item} ${position} verschieben`,
    removeLabel: ({ item, position }: { item: string; position: number }) =>
      `${item} ${position} entfernen`,
    addLabel: ({ item }: { item: string }) => `${item} hinzufügen`,
    instructionsText: 'Mit Pfeiltasten verschieben.',
    addedText: ({ item, position }: { item: string; position: number }) =>
      `${item} ${position} hinzugefügt.`,
    removedText: removed.text,
    grabbedText: ({ item, position }: { item: string; position: number }) =>
      `${item} ${position} gegriffen.`,
    movedText: moved.text,
    blockedText: ({ item, edge }: { item: string; edge: 'first' | 'last' }) =>
      `${item} ist schon ${edge === 'first' ? 'erste' : 'letzte'}.`,
    droppedText: ({ position, count }: { position: number; count: number }) =>
      `Abgelegt an Stelle ${position} von ${count}.`,
    cancelledText: 'Verschieben abgebrochen.',
  }
  return inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(listFixture(labels), {})
      yield* play.expect(HtmlLocator.label('Name, Person Nr. 2')).toExist()
      yield* play
        .expect(Locator.attr('data-slot', 'list-input-add'))
        .toHaveText('Person hinzufügen')
      yield* play
        .expect(Locator.attr('id', 'people-reorder-instructions'))
        .toHaveText('Mit Pfeiltasten verschieben.')
      const live = Locator.attr('aria-live', 'assertive')
      yield* play.click(Locator.attr('data-slot', 'list-input-add'))
      yield* play.expect(live).toHaveText('Person 3 hinzugefügt.')
      const last = HtmlLocator.role('button', { name: 'Person 3 verschieben' })
      yield* play.keydown(last, 'ArrowDown')
      yield* play.expect(live).toHaveText('Person ist schon letzte.')
      yield* play.click(last)
      yield* play.expect(live).toHaveText('Person 3 gegriffen.')
      yield* play.keydown(last, 'ArrowUp')
      yield* play.expect(live).toHaveText('Person an Stelle 2 von 3.')
      yield* play.click(
        HtmlLocator.role('button', { name: 'Person 2 verschieben' }),
      )
      yield* play.expect(live).toHaveText('Abgelegt an Stelle 2 von 3.')
      yield* play.click(
        HtmlLocator.role('button', { name: 'Person 1 entfernen' }),
      )
      yield* play.expect(live).toHaveText('Person 1 entfernt.')
      assert.deepEqual(removed.calls, [{ item: 'Person', position: 1 }])
      assert.deepEqual(moved.calls, [{ item: 'Person', position: 2, count: 3 }])
    }),
  )
})

test('List Input marks an optional list with its own marker', async () => {
  const html = await render(h =>
    ListInput(h, {
      id: 'people',
      label: 'Personen',
      optional: true,
      optionalLabel: '(freiwillig)',
      value: [],
      getItemKey: item => item,
      createItem: () => '',
      columns: [],
      onChange: () => undefined,
    }),
  )
  assert.match(html, /\(freiwillig\)/)
  assert.doesNotMatch(html, /\(optional\)/)
})

// Tokenizer, Token and Multi Selector -----------------------------------

test('Tokenizer and Token name their buttons in English by default', async () => {
  const html = await render(h =>
    h.div.children(
      Tokenizer(h, {
        id: 'tags',
        label: 'Tags',
        showClear: true,
        props: {
          items: [{ id: 'a', label: 'Alpha' }],
          value: [{ id: 'a', label: 'Alpha' }],
          required: true,
        },
        onEmit: { Changed: () => undefined, Queried: () => undefined },
      }),
      Token(h, { label: 'Beta', onRemove: 'Noop' }),
    ),
  )
  assert.match(html, /aria-label="Remove Alpha"/)
  assert.match(html, /aria-label="Clear Tags"/)
  assert.match(html, /\(required\)/)
  assert.match(html, /aria-label="Remove Beta"/)
})

test('Tokenizer and Token take their own button names', async () => {
  const remove = recorder(({ item }: { item: string }) => `${item} entfernen`)
  const html = await render(h =>
    h.div.children(
      Tokenizer(h, {
        id: 'tags',
        label: 'Schlagwörter',
        showClear: true,
        requiredLabel: '(Pflicht)',
        removeLabel: remove.text,
        clearLabel: 'Alle Schlagwörter entfernen',
        props: {
          items: [{ id: 'a', label: 'Alpha' }],
          value: [{ id: 'a', label: 'Alpha' }],
          required: true,
        },
        onEmit: { Changed: () => undefined, Queried: () => undefined },
      }),
      Token(h, { label: 'Beta', onRemove: 'Noop', removeLabel: remove.text }),
    ),
  )
  assert.match(html, /aria-label="Alpha entfernen"/)
  assert.match(html, /aria-label="Alle Schlagwörter entfernen"/)
  assert.match(html, /\(Pflicht\)/)
  assert.match(html, /aria-label="Beta entfernen"/)
  assert.deepEqual(remove.calls.map(({ item }) => item).sort(), [
    'Alpha',
    'Beta',
  ])
  assert.doesNotMatch(html, /Remove|Clear|\(required\)/)
})

test('Multi Selector names its controls in English unless it gets its own texts', async () => {
  const selector = (h: Html.H<'Noop'>, id: string, labels: object) =>
    MultiSelector(h, {
      ...labels,
      id,
      label: 'Teams',
      optional: true,
      showClear: true,
      props: {
        items: [
          { value: 'a', label: 'Alpha' },
          { value: 'b', label: 'Beta' },
        ],
        value: ['a', 'b'],
        hasSearch: true,
        open: true,
      },
      onEmit: { Changed: () => undefined, OpenChanged: () => undefined },
    })
  const english = await render(h => selector(h, 'english', {}))
  assert.match(english, />2 selected</)
  assert.match(english, /aria-label="Clear Teams"/)
  assert.match(english, /aria-label="Search Teams"/)
  assert.match(english, /\(optional\)/)
  const count = recorder(({ count }: { count: number }) => `${count} gewählt`)
  const german = await render(h =>
    selector(h, 'german', {
      selectedText: count.text,
      clearLabel: 'Auswahl leeren',
      searchLabel: 'Teams durchsuchen',
      optionalLabel: '(freiwillig)',
    }),
  )
  assert.match(german, />2 gewählt</)
  assert.match(german, /aria-label="Auswahl leeren"/)
  assert.match(german, /aria-label="Teams durchsuchen"/)
  assert.match(german, /\(freiwillig\)/)
  assert.deepEqual(count.calls, [{ count: 2 }])
  assert.doesNotMatch(german, />\d+ selected<|Clear |Search T|\(optional\)/)
})

// Transfer List ---------------------------------------------------------

const TransferMessage = UiSchema.TaggedEnum({
  Changed: { value: Schema.Array(Schema.String) },
})
const transferFixture = (labels: object) =>
  Html.component({
    name: 'TransferListLabelsFixture',
    model: Schema.Array(Schema.String),
    message: TransferMessage,
  }).make({
    init: () => ['a'],
    update: (_, { value }) => value,
    view: (h, value) =>
      h.div.children(
        TransferList(h, {
          ...labels,
          label: 'Spalten',
          showSelectAll: true,
          showClear: true,
          props: {
            id: 'columns',
            options: [
              { value: 'a', label: 'Alpha' },
              { value: 'b', label: 'Beta' },
              { value: 'c', label: 'Gamma' },
            ],
            value,
          },
          onEmit: {
            Changed: ({ value }) => TransferMessage.Changed({ value }),
          },
        }),
      ),
  })

test('Transfer List names its controls and announces changes in English by default', () =>
  inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(transferFixture({}), {})
      yield* play
        .expect(HtmlLocator.role('button', { name: 'Remove Alpha' }))
        .toExist()
      yield* play
        .expect(HtmlLocator.role('button', { name: 'Reorder Alpha' }))
        .toExist()
      yield* play
        .expect(HtmlLocator.role('button', { name: 'Clear' }))
        .toExist()
      const live = Locator.attr('aria-live', 'polite')
      yield* play.click(HtmlLocator.role('button', { name: 'Add Beta' }))
      yield* play.expect(live).toHaveText('Added Beta. 2 selected.')
      yield* play.click(HtmlLocator.role('button', { name: 'Add all' }))
      yield* play.expect(live).toHaveText('Added 1 options.')
      yield* play
        .expect(Locator.attr('id', 'columns-reorder-instructions'))
        .toHaveText(defaultTransferListLabels.instructionsText)
    }),
  ))

test('Transfer List takes its own names and announcements with their values', () => {
  const added = recorder(
    ({ item, count }: { item: string; count: number }) =>
      `${item} hinzugefügt. ${count} gewählt.`,
  )
  const cleared = recorder(
    ({ count }: { count: number }) => `${count} Optionen entfernt.`,
  )
  const labels = {
    clearLabel: 'Leeren',
    addAllLabel: 'Alle hinzufügen',
    addLabel: ({ item }: { item: string }) => `${item} hinzufügen`,
    removeLabel: ({ item }: { item: string }) => `${item} entfernen`,
    reorderLabel: ({ item }: { item: string }) => `${item} verschieben`,
    instructionsText: 'Leertaste greift.',
    addedText: added.text,
    removedText: ({ item, count }: { item: string; count: number }) =>
      `${item} entfernt. ${count} gewählt.`,
    addedAllText: ({ count }: { count: number }) =>
      `${count} Optionen hinzugefügt.`,
    clearedText: cleared.text,
    grabbedText: 'Gegriffen.',
    movedText: ({ position, count }: { position: number; count: number }) =>
      `Stelle ${position} von ${count}.`,
    blockedText: 'Weiter geht es nicht.',
    droppedText: ({ position, count }: { position: number; count: number }) =>
      `Abgelegt an Stelle ${position} von ${count}.`,
    cancelledText: 'Abgebrochen.',
  }
  return inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(transferFixture(labels), {})
      yield* play
        .expect(Locator.attr('id', 'columns-reorder-instructions'))
        .toHaveText('Leertaste greift.')
      const live = Locator.attr('aria-live', 'polite')
      yield* play.click(HtmlLocator.role('button', { name: 'Beta hinzufügen' }))
      yield* play.expect(live).toHaveText('Beta hinzugefügt. 2 gewählt.')
      const beta = HtmlLocator.role('button', { name: 'Beta verschieben' })
      yield* play.click(beta)
      yield* play.expect(live).toHaveText('Gegriffen.')
      yield* play.keydown(beta, 'ArrowDown')
      yield* play.expect(live).toHaveText('Weiter geht es nicht.')
      yield* play.keydown(beta, 'ArrowUp')
      yield* play.expect(live).toHaveText('Stelle 1 von 2.')
      yield* play.click(beta)
      yield* play.expect(live).toHaveText('Abgelegt an Stelle 1 von 2.')
      yield* play.click(HtmlLocator.role('button', { name: 'Alle hinzufügen' }))
      yield* play.expect(live).toHaveText('1 Optionen hinzugefügt.')
      yield* play.click(HtmlLocator.role('button', { name: 'Gamma entfernen' }))
      yield* play.expect(live).toHaveText('Gamma entfernt. 2 gewählt.')
      yield* play.click(HtmlLocator.role('button', { name: 'Leeren' }))
      yield* play.expect(live).toHaveText('2 Optionen entfernt.')
      assert.deepEqual(added.calls, [{ item: 'Beta', count: 2 }])
      assert.deepEqual(cleared.calls, [{ count: 2 }])
    }),
  )
})

// Date Range Input ------------------------------------------------------

test('Date Range Input names its clear button after the label unless it gets its own name', async () => {
  const input = (h: Html.H<'Noop'>, id: string, labels: object) =>
    DateRangeInput(h, {
      ...labels,
      id,
      label: 'Zeitraum',
      clearable: true,
      props: {
        calendar: {
          today: '2028-02-29',
          value: { start: '2028-03-01', end: '2028-03-05' },
        },
      },
      onEmit: { OpenChanged: () => undefined, Picked: () => undefined },
    })
  const html = await render(h =>
    h.div.children(
      input(h, 'english', {}),
      input(h, 'german', { clearLabel: 'Zeitraum leeren' }),
    ),
  )
  assert.match(html, /aria-label="Clear Zeitraum"/)
  assert.match(html, /aria-label="Zeitraum leeren"/)
})

test('Date Range Input passes its own texts to the calendar', () => {
  const Fixture = Html.component({
    name: 'DateRangeInputCalendarFixture',
    model: Schema.Null,
    message: Schema.Never,
  }).make({
    init: () => null,
    update: $ => $.model,
    view: h =>
      h.div.children(
        DateRangeInput(h, {
          id: 'stay',
          label: 'Aufenthalt',
          calendarLabels: {
            previousMonthLabel: 'Voriger Monat',
            nextMonthLabel: 'Nächster Monat',
          },
          props: { calendar: { today: '2028-02-29', value: null } },
          onEmit: { OpenChanged: () => undefined, Picked: () => undefined },
        }),
      ),
  })
  return inHost(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Fixture, {})
      yield* play.click(Locator.attr('data-slot', 'date-range-input-toggle'))
      yield* play
        .expect(HtmlLocator.role('button', { name: 'Voriger Monat' }))
        .toExist()
      yield* play
        .expect(HtmlLocator.role('button', { name: 'Nächster Monat' }))
        .toExist()
    }),
  )
})

// Markdown --------------------------------------------------------------

test('Markdown names citations and code blocks in English unless it gets its own texts', async () => {
  const source = 'Siehe [rfc].\n\n```ts\nconst a = 1\n```'
  const sources = { rfc: { title: 'RFC 9110' } }
  const citation = recorder(
    ({ number, title }: { number: number; title: string }) =>
      `Quelle ${number}: ${title}`,
  )
  const html = await render(h =>
    h.div.children(
      Markdown(h, { id: 'english', source, sources }),
      Markdown(h, {
        id: 'german',
        source,
        sources,
        citationLabel: citation.text,
        codeBlockLabels: { copyLabel: 'Code kopieren' },
      }),
    ),
  )
  assert.match(html, /aria-label="Citation 1: RFC 9110"/)
  assert.match(html, /aria-label="Copy code"/)
  assert.match(html, /aria-label="Quelle 1: RFC 9110"/)
  assert.match(html, /aria-label="Code kopieren"/)
  assert.deepEqual(citation.calls, [{ number: 1, title: 'RFC 9110' }])
})

// Further building blocks -----------------------------------------------

test('Resizable names its handles in English unless it gets its own names', async () => {
  const panels = [
    { key: 'nav', label: 'Navigation', content: 'a' },
    { key: 'main', content: 'b' },
    { key: 'aside', content: 'c' },
  ]
  const resize = recorder(
    ({ position, label }: { position: number; label: string | undefined }) =>
      `${label ?? `Bereich ${position}`} anpassen`,
  )
  const html = await render(h =>
    h.div.children(
      ResizableGroup(h, { id: 'english', panels }),
      ResizableGroup(h, {
        id: 'german',
        panels,
        label: 'Bereiche',
        resizeLabel: resize.text,
      }),
    ),
  )
  assert.match(html, /aria-label="Resize Navigation"/)
  assert.match(html, /aria-label="Resize panel 2"/)
  assert.match(html, /aria-label="Navigation anpassen"/)
  assert.match(html, /aria-label="Bereich 2 anpassen"/)
  assert.match(html, /aria-label="Bereiche"/)
  assert.deepEqual(resize.calls, [
    { position: 1, label: 'Navigation' },
    { position: 2, label: undefined },
  ])
})

test('Input OTP names its character fields in English unless it gets its own names', async () => {
  const character = recorder(
    ({
      label,
      position,
      count,
    }: {
      label: string
      position: number
      count: number
    }) => `${label}, Zeichen ${position} von ${count}`,
  )
  const html = await render(h =>
    h.div.children(
      InputOtp(h, {
        key: 'english',
        props: { length: 2, value: Redacted.make('') },
      }),
      InputOtp(h, {
        key: 'german',
        ariaLabel: 'Einmalcode',
        characterLabel: character.text,
        props: { length: 2, value: Redacted.make('') },
      }),
    ),
  )
  assert.match(html, /aria-label="One-time password, character 2 of 2"/)
  assert.match(html, /aria-label="Einmalcode, Zeichen 2 von 2"/)
  assert.deepEqual(character.calls, [
    { label: 'Einmalcode', position: 1, count: 2 },
    { label: 'Einmalcode', position: 2, count: 2 },
  ])
})

test('Breadcrumb names collapsed levels in English unless it gets its own names', async () => {
  const items = ['A', 'B', 'C', 'D', 'E', 'F'].map(label => ({
    kind: 'link' as const,
    label,
    href: `/${label}`,
  }))
  const omitted = recorder(
    ({ count }: { count: number }) => `${count} Ebenen ausgeblendet`,
  )
  const html = await render(h =>
    h.div.children(
      Breadcrumb(h, { items }),
      Breadcrumb(h, {
        items,
        ariaLabel: 'Pfad',
        omittedLabel: omitted.text,
      }),
      Breadcrumb(h, {
        items: [{ kind: 'ellipsis' }],
        moreLabel: 'Weitere Ebenen',
      }),
    ),
  )
  assert.match(html, /aria-label="3 omitted levels"/)
  assert.match(html, /aria-label="Pfad"/)
  assert.match(html, /aria-label="3 Ebenen ausgeblendet"/)
  assert.match(html, /aria-label="Weitere Ebenen"/)
  assert.deepEqual(omitted.calls, [{ count: 3 }])
})

test('File Input reports its limits in English unless it gets its own texts', async () => {
  const file = new File(['x'.repeat(2048)], 'bericht.pdf')
  assert.deepEqual(validateFileLimits([file, file], { maxSize: 1024 }).errors, [
    '"bericht.pdf" exceeds the 1.0 KB size limit',
    '"bericht.pdf" exceeds the 1.0 KB size limit',
  ])
  const small = new File(['x'], 'notiz.txt')
  assert.deepEqual(validateFileLimits([small, small], { maxFiles: 1 }).errors, [
    'You can upload up to 1 files',
  ])
  const tooLarge = recorder(
    ({
      name,
      maxSize,
      limit,
    }: {
      name: string
      maxSize: number
      limit: string
    }) => `${name} ist größer als ${limit} (${maxSize} Bytes)`,
  )
  assert.deepEqual(
    validateFileLimits([file, small, small], {
      maxSize: 1024,
      maxFiles: 1,
      tooLargeText: tooLarge.text,
      tooManyText: ({ count }) => `Höchstens ${count} Datei`,
    }).errors,
    ['bericht.pdf ist größer als 1.0 KB (1024 Bytes)', 'Höchstens 1 Datei'],
  )
  assert.deepEqual(tooLarge.calls, [
    { name: 'bericht.pdf', maxSize: 1024, limit: '1.0 KB' },
  ])
  const html = await render(h =>
    h.div.children(
      FileInput(h, { id: 'english', label: 'Anhang', optional: true }),
      FileInput(h, {
        id: 'german',
        label: 'Anhang',
        required: true,
        requiredLabel: '(Pflicht)',
        placeholder: 'Dateien wählen',
      }),
    ),
  )
  assert.match(html, /Anhang<!--[^>]*--> \(optional\)|Anhang \(optional\)/)
  assert.match(html, /\(Pflicht\)/)
  assert.match(html, /Dateien wählen/)
})

test('Stat names its trend arrows in English unless it gets its own names', async () => {
  const html = await render(h =>
    h.div.children(
      Stat(h, {
        label: 'Umsatz',
        value: '10',
        delta: { direction: 'up', value: '+2' },
      }),
      Stat(h, {
        label: 'Umsatz',
        value: '10',
        delta: { direction: 'down', value: '-2' },
        decreaseLabel: 'Rückgang',
      }),
      Stat(h, {
        label: 'Umsatz',
        value: '10',
        delta: { direction: 'flat', value: '0' },
        noChangeLabel: 'Unverändert',
      }),
    ),
  )
  assert.match(html, /role="img" aria-label="Increase"/)
  assert.match(html, /role="img" aria-label="Rückgang"/)
  assert.match(html, /role="img" aria-label="Unverändert"/)
})

test('Log Stream takes its own name and keeps its English jump texts', async () => {
  const stream = (h: Html.H<'Noop'>, id: string, labels: object) =>
    LogStream(h, { ...labels, id, entries: [] })
  const html = await render(h =>
    h.div.children(
      stream(h, 'english', {}),
      stream(h, 'german', {
        label: 'Protokoll',
        endLabel: 'Zum neuesten Eintrag',
        startLabel: 'Zum Anfang',
      }),
    ),
  )
  assert.match(html, /aria-label="Log stream"/)
  assert.match(html, /aria-label="Protokoll"/)
  assert.equal(defaultLogStreamLabels.endLabel, 'Jump to latest log entry')
  assert.equal(defaultLogStreamLabels.newContentLabel, 'New log entries')
})
