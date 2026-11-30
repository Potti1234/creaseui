import { defineComponentDocs } from '../types'
import { PaginationDemo, type PaginationDemoKind } from './pagination-demo'
import demoSource from './pagination-demo.ts?raw'
import { exampleApplicationSource } from './source'

const examples = [
  ['Addressable pages', 'addressable'],
  ['In-place results', 'in-place'],
  ['Compact neighborhood', 'compact'],
  ['Disabled boundary', 'disabled'],
  ['Simple', 'simple'],
  ['Icons Only', 'icons'],
  ['RTL', 'rtl'],
] as const satisfies ReadonlyArray<readonly [string, PaginationDemoKind]>

const addressableSource = exampleApplicationSource({
  imports: `import { Pagination } from '@/ui/effect/ui'`,
  body: `Pagination(h, {
  page: Number(new URLSearchParams(location.search).get('page') ?? 6),
  totalPages: 12,
  siblingCount: 1,
  boundaryCount: 1,
  navigation: { kind: 'link', href: page => \`?page=\${page}\` },
  ariaLabel: 'Invoice pages',
})`,
})

const localSource = (kind: PaginationDemoKind) => `${demoSource
  .replace('import { Html }', 'import { BrowserHost, Html }')
  .replace('import { Schema }', 'import { Effect, Layer, Schema }')
  .replace("from '#components'", "from '@/ui/effect/ui'")
  .trimEnd()}

const root = document.getElementById('root')
if (root === null) throw new Error('Missing root')
Layer.launch(BrowserHost.mount(PaginationDemo, { kind: '${kind}', id: 'pagination-preview' }, root)).pipe(Effect.runFork)`

export const componentDocs = defineComponentDocs({
  usage: addressableSource,
  examples: examples.map(([title, kind]) => ({
    title,
    source: kind === 'addressable' ? addressableSource : localSource(kind),
    view: (h, context) =>
      PaginationDemo(h, {
        key: context.idPrefix,
        props: { kind, id: `${context.idPrefix}-rows` },
      }),
  })),
})
