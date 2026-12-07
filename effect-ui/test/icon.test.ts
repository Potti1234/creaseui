import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'
import { MapPin } from 'lucide'
import { build } from 'rolldown'

import { hasIcon, type IconName } from '../src/behaviors/icon'
import { iconNodes } from '../src/behaviors/icon-nodes'
import type { IconNode } from '../src/behaviors/icon-svg'
import { Icon } from '../src/ui/icon'

const kebab = (pascal: string): IconName => {
  const name = pascal.replace(/(?<!^)([A-Z0-9])/gu, '-$1').toLowerCase()
  if (!hasIcon(name)) throw new Error(`${pascal} is no built-in icon`)
  return name
}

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

test('Icon marks an unknown name and draws the question mark', async () => {
  const Unknown = Html.component({
    name: 'UnknownIcon',
    model: Schema.Null,
    message: Schema.Never,
  }).make({
    init: () => null,
    update: $ => $.model,
    // A name from data: the type allows only built-in names.
    view: h => Icon(h, { name: 'no-such-icon' as 'search' }),
  })
  const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Unknown, {}))
  assert.match(html, /data-icon-missing="no-such-icon"/)
  assert.match(html, /<path[^>]*d="M12 17h\.01"/)
})

/* A component that needs one or two glyphs imports them from `icon-nodes`
   and renders them with `IconSvgBehavior`; looking an icon up by `name`
   would bundle the whole built-in set (about 46 kB minified). */
const componentsWithGlyphs = {
  'ui/checkbox': ['Checkbox', 'Check', 'Minus'],
  'ui/dialog': ['Dialog', 'X'],
  'ui/alert-dialog': ['AlertDialog'],
  'ui/link': ['Link', 'ExternalLink'],
  'ui/dropdown-menu': ['DropdownMenu', 'Check', 'ChevronRight'],
  'ui/sidebar': ['Sidebar', 'PanelLeft', 'X'],
  'ui/select': ['Select'],
  'ui/date-picker': ['DatePicker'],
  'ui/icon': ['IconSvg'],
} as const

const sourceRoot = fileURLToPath(new URL('../src/', import.meta.url))
const bundle = async (file: string, name: string) => {
  const result = await build({
    input: 'entry',
    write: false,
    logLevel: 'silent',
    external: id => id.startsWith('effect') || id === 'tailwind-merge',
    plugins: [
      {
        name: 'entry',
        resolveId: id => (id === 'entry' ? id : null),
        load: id =>
          id === 'entry'
            ? `export { ${name} } from ${JSON.stringify(path.join(sourceRoot, `${file}.ts`))}`
            : null,
      },
    ],
    output: { format: 'esm', minify: true },
  })
  return result.output[0].code
}
const pathsOf = (node: IconNode) =>
  node.flatMap(([, attributes]) =>
    typeof attributes['d'] === 'string' ? [attributes['d']] : [],
  )

test('components bundle only the glyphs they draw', async () => {
  for (const [file, [name, ...glyphs]] of Object.entries(
    componentsWithGlyphs,
  )) {
    const code = await bundle(file, name)
    // Accessibility is in the built-in set and used by none of these.
    for (const d of pathsOf(iconNodes.accessibility))
      assert.ok(!code.includes(d), `${file} bundles the whole icon set`)
    for (const glyph of glyphs)
      for (const d of pathsOf(iconNodes[kebab(glyph)]))
        assert.ok(code.includes(d), `${file} misses ${glyph}`)
  }
})

test('Icon by name still bundles the built-in set', async () => {
  const code = await bundle('ui/icon', 'Icon')
  for (const d of pathsOf(iconNodes.accessibility)) assert.ok(code.includes(d))
})

test('no component looks up a fixed glyph by name', () => {
  const offenders = ['ui', 'behaviors'].flatMap(directory =>
    readdirSync(path.join(sourceRoot, directory))
      .filter(file => file.endsWith('.ts') && file !== 'icon.ts')
      .flatMap(file => {
        const text = readFileSync(
          path.join(sourceRoot, directory, file),
          'utf8',
        )
        return /\bIcon(?:Behavior)?\(h, \{\s*name:\s*'/u.test(text)
          ? [`${directory}/${file}`]
          : []
      }),
  )
  assert.deepEqual(offenders, [])
})
