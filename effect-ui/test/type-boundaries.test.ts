import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Option } from 'effect'

import { shadcnTooltip, type ChartTheme } from '../src/behaviors/chart'
import { hexToRgb, parseColorString } from '../src/behaviors/color-math'
import { rowHeightIds, rowHeights } from '../src/behaviors/data-grid'
import { hasIcon, iconNames } from '../src/behaviors/icon'
import { iconNodes } from '../src/behaviors/icon-nodes'
import { isMapLayerConfig } from '../src/behaviors/map-layers'
import {
  isStyleSpecification,
  MAP_TRANSLATIONS,
  mapTranslations,
} from '../src/behaviors/map-style'
import { formatInstant } from '../src/behaviors/timestamp-format'
import { definedProps } from '../src/lib/defined'

/* These cover the places where type assertions were replaced by checks:
   the checks must accept what the components write and reject the rest. */

test('definedProps keeps every own property that has a value', () => {
  const inherited = Object.create({ inherited: 'yes' })
  inherited.own = 'kept'
  assert.deepEqual(
    definedProps({ a: 'x', b: undefined, c: null, d: 0, e: false, f: '' }),
    { a: 'x', c: null, d: 0, e: false, f: '' },
  )
  assert.deepEqual(definedProps(inherited), { own: 'kept' })
})

test('iconNames lists exactly the built-in icons', () => {
  assert.deepEqual(iconNames, Object.keys(iconNodes))
  assert.ok(iconNames.every(hasIcon))
})

test('rowHeightIds names every row height in menu order', () => {
  assert.deepEqual(rowHeightIds, Object.keys(rowHeights))
})

test('color strings parse channels and reject partial matches', () => {
  assert.deepEqual(
    hexToRgb('#0af'),
    Option.some({ r: 0, g: 170, b: 255, a: 1 }),
  )
  assert.ok(Option.isNone(hexToRgb('#12')))
  assert.deepEqual(
    parseColorString('rgb(10, 20, 30)'),
    Option.some({ r: 10, g: 20, b: 30, a: 1 }),
  )
  assert.deepEqual(
    parseColorString('rgba(100% 0% 0% / 50%)'),
    Option.some({ r: 255, g: 0, b: 0, a: 0.5 }),
  )
  assert.deepEqual(
    parseColorString('hsl(120 100% 50%)'),
    Option.some({ r: 0, g: 255, b: 0, a: 1 }),
  )
  assert.ok(Option.isNone(parseColorString('rgb(10, 20)')))
  assert.ok(Option.isNone(parseColorString('hsl(120, 100%)')))
  assert.ok(Option.isNone(parseColorString('color(srgb 1 0 0)')))
})

test('mapTranslations picks the language before the region', () => {
  assert.equal(mapTranslations('de-AT').zoomIn, MAP_TRANSLATIONS.de.zoomIn)
  assert.equal(mapTranslations('pt-BR').zoomIn, MAP_TRANSLATIONS.en.zoomIn)
  assert.equal(mapTranslations('fr', { close: 'Fermer' }).close, 'Fermer')
})

test('isStyleSpecification checks the parts MapLibre dispatches on', () => {
  assert.ok(isStyleSpecification({ version: 8, sources: {}, layers: [] }))
  assert.ok(!isStyleSpecification({ version: 7, sources: {}, layers: [] }))
  assert.ok(!isStyleSpecification({ version: 8, sources: [], layers: [] }))
  assert.ok(!isStyleSpecification({ version: 8, sources: {} }))
  assert.ok(!isStyleSpecification(null))
})

test('isMapLayerConfig accepts what the layer views serialize', () => {
  const layer = {
    id: 'route',
    source: {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: [] },
    },
    layers: [{ id: 'route-line', type: 'line', source: 'route' }],
    interactive: true,
  }
  assert.ok(isMapLayerConfig(JSON.parse(JSON.stringify(layer))))
  assert.ok(!isMapLayerConfig({ ...layer, source: { type: 'vector' } }))
  assert.ok(!isMapLayerConfig({ ...layer, layers: [{ id: 'x' }] }))
  assert.ok(!isMapLayerConfig({ ...layer, cluster: 'yes' }))
  assert.ok(!isMapLayerConfig([]))
})

const theme: ChartTheme = {
  chart1: '#000',
  chart2: '#111',
  chart3: '#222',
  chart4: '#333',
  chart5: '#444',
  border: '#ddd',
  mutedForeground: '#666',
  foreground: '#000',
  background: '#fff',
  primary: '#000',
  fontFamily: 'sans-serif',
}

const param = (seriesName: string, value: number | readonly number[]) => ({
  componentType: 'series',
  componentSubType: 'line',
  componentIndex: 0,
  seriesName,
  name: 'Mar',
  dataIndex: 2,
  data: null,
  value: typeof value === 'number' ? value : [...value],
  color: '#2563eb',
  $vars: [],
})

test('the tooltip reads rows straight from the ECharts params', () => {
  const tooltip = shadcnTooltip(theme, {
    formatHeading: (name, index) => `${name} #${index}`,
  })
  const formatter = Array.isArray(tooltip) ? undefined : tooltip.formatter
  if (typeof formatter !== 'function')
    return assert.fail('shadcnTooltip has no formatter function')
  const html = String(
    formatter([param('Desktop', 186), param('Mobile', [0, 80])], ''),
  )
  assert.match(html, /Mar #2/)
  assert.match(html, /Desktop[\s\S]*186/)
  assert.match(html, /Mobile[\s\S]*80/)
  assert.match(html, /background:#2563eb/)
})

test('system formats read the wall clock of the requested zone', () => {
  const instant = new Date('2026-12-06T23:30:05Z')
  assert.equal(
    formatInstant(instant, 'system_date_time', { timeZone: 'Europe/Berlin' }),
    '2026-12-07 00:30:05',
  )
  assert.equal(
    formatInstant(instant, 'system_time', { timeZone: 'America/New_York' }),
    '18:30:05',
  )
})
