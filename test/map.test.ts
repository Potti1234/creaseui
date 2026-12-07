import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { StyleSpecification } from 'maplibre-gl'
import {
  createMapStyle,
  localizeMapLabel,
  MAP_PALETTES,
  mapTranslations,
} from '../src/lib/map-style.ts'
import { arcCoordinates } from '../src/lib/map-layers.ts'
import {
  decodeMapConfig,
  decodeMapCoordinate,
  decodeMapLayer,
  decodeMapLocalization,
} from '../src/lib/map-runtime.ts'
import {
  COMPONENTS,
  COMPONENT_GROUPS,
  MAP_COMPONENTS,
} from '../src/docs/component-metadata.ts'

const base: StyleSpecification = {
  version: 8,
  sources: {
    basemap: {
      type: 'vector',
      tiles: ['https://example.test/{z}/{x}/{y}.pbf'],
    },
  },
  layers: [
    {
      id: 'background',
      type: 'background',
      paint: { 'background-color': '#ffffff' },
    },
    {
      id: 'water',
      type: 'fill',
      source: 'basemap',
      'source-layer': 'water',
      paint: { 'fill-color': '#ffffff', 'fill-opacity': 0.4 },
    },
    {
      id: 'highway_major_casing',
      type: 'line',
      source: 'basemap',
      'source-layer': 'transportation',
      paint: { 'line-color': '#ffffff', 'line-width': 2 },
    },
    {
      id: 'label_city',
      type: 'symbol',
      source: 'basemap',
      'source-layer': 'place',
      layout: {
        'text-field': [
          'case',
          ['has', 'name:nonlatin'],
          ['concat', ['get', 'name:latin'], '\n', ['get', 'name:nonlatin']],
          ['coalesce', ['get', 'name_en'], ['get', 'name']],
        ],
      },
    },
  ],
}

describe('map palettes and localization', () => {
  it('themes a copy while retaining source definitions and unrelated paint', () => {
    const snapshot = structuredClone(base)
    const result = createMapStyle(base, {
      palette: MAP_PALETTES.dark,
      language: 'de-DE',
    })
    assert.deepEqual(base, snapshot)
    assert.deepEqual(result.sources, base.sources)
    assert.equal(
      result.layers[0]?.type === 'background' &&
        result.layers[0].paint?.['background-color'],
      MAP_PALETTES.dark.bg,
    )
    const water = result.layers[1]!
    assert.equal(
      water.type === 'fill' && water.paint?.['fill-color'],
      MAP_PALETTES.dark.water,
    )
    assert.equal(water.type === 'fill' && water.paint?.['fill-opacity'], 0.4)
    const road = result.layers[2]!
    assert.equal(
      road.type === 'line' && road.paint?.['line-color'],
      MAP_PALETTES.dark.roadCasing,
    )
    const label = result.layers[3]!
    assert.deepEqual(
      label.type === 'symbol' && label.layout?.['text-field'],
      localizeMapLabel(['get', 'name'], 'de-DE'),
    )
  })
  it('preserves custom style colors unless theming is requested', () => {
    assert.deepEqual(createMapStyle(base), base)
    assert.deepEqual(createMapStyle(base, { language: 'native' }), base)
  })
  it('retains non-name fields and formatting while localizing names', () => {
    const name = localizeMapLabel(['get', 'name'], 'fr')
    assert.deepEqual(
      localizeMapLabel(
        ['concat', ['get', 'name_en'], ' (', ['get', 'ref'], ')'],
        'fr',
      ),
      ['concat', name, ' (', ['get', 'ref'], ')'],
    )
    assert.deepEqual(localizeMapLabel('{name} ({ref})', 'fr'), [
      'concat',
      name,
      ' (',
      ['to-string', ['get', 'ref']],
      ')',
    ])
    assert.deepEqual(localizeMapLabel(['literal', ['name']], 'fr'), [
      'literal',
      ['name'],
    ])
    assert.equal(localizeMapLabel('{ref}', 'fr'), '{ref}')
    assert.deepEqual(
      localizeMapLabel(['get', 'name_de'], 'de'),
      localizeMapLabel(['get', 'name:de'], 'de'),
    )
  })
  it('supports regional locale codes and product-specific translations', () => {
    assert.equal(mapTranslations('de-DE').zoomIn, 'Vergrößern')
    assert.equal(mapTranslations('fr-FR').close, 'Fermer la fenêtre')
    assert.equal(
      mapTranslations('ja', { loading: '読み込み中' }).loading,
      '読み込み中',
    )
    assert.equal(mapTranslations('ja').zoomIn, 'Zoom in')
  })
})

describe('map composition', () => {
  it('groups documentation pages without duplicates and keeps maps together', () => {
    assert.equal(MAP_COMPONENTS.length, 10)
    const groupedComponents = COMPONENT_GROUPS.flatMap(
      group => group.components,
    )
    assert.equal(new Set(groupedComponents).size, COMPONENTS.length)
    assert.deepEqual([...groupedComponents].sort(), [...COMPONENTS].sort())
    assert.deepEqual(
      COMPONENT_GROUPS.find(group => group.label === 'Maps')?.components,
      MAP_COMPONENTS,
    )
    assert.deepEqual(
      COMPONENT_GROUPS.find(group => group.label === 'Date & Time')?.components,
      [
        'Calendar',
        'Date Input',
        'Date Picker',
        'Date Range Input',
        'Date Time Input',
        'Time Input',
        'Timer',
        'Timestamp',
      ],
    )
    assert.deepEqual(
      COMPONENT_GROUPS.find(group => group.label === 'Chat & Messaging')
        ?.components,
      [
        'Attachment',
        'Bubble',
        'Chat Reasoning',
        'Log Stream',
        'Message',
        'Message Scroller',
      ],
    )
    assert.ok(
      COMPONENT_GROUPS.find(
        group => group.label === 'Content',
      )?.components.some(name => name === 'Markdown'),
    )
  })
  it('keeps arc endpoints and takes the short path across the antimeridian', () => {
    const points = arcCoordinates({
      from: [179, 10],
      to: [-179, 12],
      samples: 8,
      curvature: 0,
    })
    assert.deepEqual(points[0], [179, 10])
    assert.deepEqual(points.at(-1), [181, 12])
    assert.equal(points.length, 9)
    assert.deepEqual(points[4], [180, 11])
  })
})

describe('map data attribute decoding', () => {
  it('decodes the map config and keeps English as the default language', () => {
    assert.deepEqual(
      decodeMapConfig(
        JSON.stringify({
          center: [11.5, 48.1],
          zoom: 9,
          theme: 'dark',
          styles: { light: 'https://example.test/style.json', dark: base },
          palette: { water: '#0000ff' },
          translations: { retry: 'Nochmal' },
        }),
      ),
      {
        language: 'en',
        center: [11.5, 48.1],
        zoom: 9,
        theme: 'dark',
        styles: { light: 'https://example.test/style.json', dark: base },
        palette: { water: '#0000ff' },
        translations: { retry: 'Nochmal' },
      },
    )
    assert.equal(
      decodeMapConfig(JSON.stringify({ language: 'de' })).language,
      'de',
    )
  })
  it('falls back to defaults for missing, malformed or mistyped configs', () => {
    for (const text of [
      null,
      undefined,
      '{',
      '[]',
      JSON.stringify({ center: ['11.5', 48.1] }),
      JSON.stringify({ theme: 'sepia' }),
      JSON.stringify({ palette: { unknownKey: '#fff' } }),
      JSON.stringify({ styles: { dark: { version: 7 } } }),
    ])
      assert.deepEqual(decodeMapConfig(text), { language: 'en' })
  })
  it('decodes coordinates only as two numbers', () => {
    assert.deepEqual(decodeMapCoordinate('[13.4,52.5]'), [13.4, 52.5])
    for (const text of [undefined, 'oops', '[13.4]', '["13.4",52.5]', '{}'])
      assert.equal(decodeMapCoordinate(text), undefined)
  })
  it('decodes control and popup localization and ignores other props', () => {
    assert.deepEqual(
      decodeMapLocalization(
        JSON.stringify({
          position: 'top-left',
          showZoom: true,
          language: 'fr',
          translations: { close: 'Fermer' },
        }),
      ),
      { language: 'fr', translations: { close: 'Fermer' } },
    )
    assert.deepEqual(
      decodeMapLocalization(JSON.stringify({ translations: { close: 1 } })),
      {},
    )
  })
  it('accepts GeoJSON layer descriptors and rejects malformed ones', () => {
    const layer = {
      id: 'routes',
      source: { type: 'geojson', data: { type: 'FeatureCollection' } },
      layers: [{ id: 'routes-line', type: 'line', source: 'routes' }],
      interactive: true,
    }
    assert.deepEqual(decodeMapLayer(JSON.stringify(layer)), layer)
    for (const broken of [
      { ...layer, id: 3 },
      { ...layer, source: { type: 'vector', url: 'x' } },
      { ...layer, layers: [{ id: 'routes-line' }] },
    ])
      assert.equal(decodeMapLayer(JSON.stringify(broken)), undefined)
    assert.equal(decodeMapLayer('not json'), undefined)
  })
})
