import { defineComponentDocs } from '../types'
import {
  NavigationMenuDemo,
  type NavigationMenuDemoKind,
} from './navigation-menu-demo'
import demoSource from './navigation-menu-demo.ts?raw'

const examples = [
  ['Semantic links', 'semantic'],
  ['Popover disclosure', 'disclosure'],
  ['Responsive fallback', 'responsive'],
  ['RTL', 'rtl'],
] as const satisfies ReadonlyArray<readonly [string, NavigationMenuDemoKind]>

const source = (kind: NavigationMenuDemoKind) => `${demoSource
  .replace('import { Html }', 'import { BrowserHost, Html }')
  .replace('import { Schema }', 'import { Effect, Layer, Schema }')
  .replace("from '#components'", "from '@/ui/effect/ui'")
  .trimEnd()}

const root = document.getElementById('root')
if (root === null) throw new Error('Missing root')
Layer.launch(BrowserHost.mount(NavigationMenuDemo, { kind: '${kind}' }, root)).pipe(Effect.runFork)`

export const componentDocs = defineComponentDocs({
  usage: source('semantic'),
  examples: examples.map(([title, kind]) => ({
    title,
    source: source(kind),
    view: (h, context) =>
      NavigationMenuDemo(h, { key: context.idPrefix, props: { kind } }),
  })),
})
