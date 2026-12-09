import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

/* Guards patterns that strict consumer lint setups (such as the anti-slop
   rules no-conditional-empty-object-spread, no-known-value-widening and
   no-manual-tagged-type) reject in installed registry files. The checks
   are textual on purpose, so they stay cheap and need no compiler API. */

const root = fileURLToPath(new URL('../src/', import.meta.url))
const sources = ['ui', 'behaviors', 'lib'].flatMap(directory =>
  readdirSync(path.join(root, directory))
    .filter(file => file.endsWith('.ts') && !file.endsWith('.d.ts'))
    .map(file => {
      const relative = `${directory}/${file}`
      return { relative, text: readFileSync(path.join(root, relative), 'utf8') }
    }),
)

const lineOf = (text: string, index: number) =>
  text.slice(0, index).split('\n').length

const matches = (pattern: RegExp) =>
  sources.flatMap(({ relative, text }) =>
    [...text.matchAll(pattern)].map(
      match => `${relative}:${lineOf(text, match.index)}`,
    ),
  )

test('no conditional empty-object spreads', () => {
  // `...(condition ? {} : { key })` and `...(condition ? { key } : {})`.
  assert.deepEqual(
    matches(
      /\.\.\.\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*?\?\s*\{\s*\}\s*:|\.\.\.\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*?:\s*\{\s*\}\s*\)/gu,
    ),
    [],
  )
})

test('no open dictionary annotations on object literals', () => {
  // `const x: Record<string, T> = { ... }`, also under Readonly/Partial.
  assert.deepEqual(
    matches(
      /\b(?:const|let)\s+\w+\s*:\s*(?:Readonly<\s*)?(?:Partial<\s*)?(?:Record<\s*string\s*,|\{\s*(?:readonly\s+)?\[\w+\s*:\s*string\])[^=]*=\s*\{/gu,
    ),
    [],
  )
})

test('no hand-written _tag in type filters', () => {
  // `Extract<typeof Message.Type, { _tag: 'A' | 'B' }>`: name the members
  // through their constructors, `ReturnType<typeof Message.A>`, instead.
  assert.deepEqual(
    matches(/\b(?:Extract|Exclude)<[^>]*\{\s*(?:readonly\s+)?_tag\s*:/gu),
    [],
  )
})
