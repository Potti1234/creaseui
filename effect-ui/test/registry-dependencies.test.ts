import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { Schema } from 'effect'

/* Every relative import of a registry file must be installed with it: the
   imported file belongs to the same item or to one of its (transitive)
   registryDependencies. Otherwise a fresh `shadcn add` fails with
   "Cannot find module". */

const Registry = Schema.fromJsonString(
  Schema.Struct({
    items: Schema.Array(
      Schema.Struct({
        name: Schema.String,
        registryDependencies: Schema.optionalKey(Schema.Array(Schema.String)),
        files: Schema.optionalKey(
          Schema.Array(Schema.Struct({ path: Schema.String })),
        ),
      }),
    ),
  }),
)
const RootRegistry = Schema.fromJsonString(
  Schema.Struct({ include: Schema.Array(Schema.String) }),
)
const readRegistry = (file: string) =>
  Schema.decodeUnknownSync(Registry)(readFileSync(file, 'utf8'))

const root = fileURLToPath(new URL('..', import.meta.url))
const registry = readRegistry(path.join(root, 'registry.json'))
const NAMESPACE = '@crease-effect/'
const byName = new Map(registry.items.map(item => [item.name, item]))
/* The namespace also serves the root registry's items, such as the theme. */
const repository = path.join(root, '..')
const published = new Set(
  Schema.decodeUnknownSync(RootRegistry)(
    readFileSync(path.join(repository, 'registry.json'), 'utf8'),
  ).include.flatMap(file =>
    readRegistry(path.join(repository, file)).items.map(item => item.name),
  ),
)
const owners = new Map<string, Set<string>>()
for (const item of registry.items)
  for (const file of item.files ?? []) {
    const owner = owners.get(file.path) ?? new Set<string>()
    owner.add(item.name)
    owners.set(file.path, owner)
  }

const IMPORT =
  /(?:^|\n)\s*(?:import|export)\s+(?:type\s+)?(?:[^'";]*?\s+from\s+)?['"](\.{1,2}\/[^'"]+)['"]/gu
const EXTENSIONS = ['', '.ts', '.d.ts', '/index.ts']

const isFile = (file: string) => {
  try {
    return statSync(path.join(root, file)).isFile()
  } catch {
    return false
  }
}
const resolve = (from: string, specifier: string) => {
  const base = path.posix.join(path.posix.dirname(from), specifier)
  return EXTENSIONS.map(extension => `${base}${extension}`).find(
    candidate => owners.has(candidate) || isFile(candidate),
  )
}

const installed = (name: string) => {
  const seen = new Set<string>()
  const queue = [name]
  while (queue.length > 0) {
    const next = queue.pop()
    if (next === undefined || seen.has(next)) continue
    seen.add(next)
    for (const dependency of byName.get(next)?.registryDependencies ?? [])
      if (dependency.startsWith(NAMESPACE))
        queue.push(dependency.slice(NAMESPACE.length))
  }
  return seen
}

test('registry items declare every item their files import', () => {
  const problems: string[] = []
  for (const item of registry.items) {
    const closure = installed(item.name)
    for (const file of item.files ?? []) {
      if (!/\.tsx?$/u.test(file.path)) continue
      const source = readFileSync(path.join(root, file.path), 'utf8')
      for (const [, specifier] of source.matchAll(IMPORT)) {
        if (specifier === undefined) continue
        const target = resolve(file.path, specifier)
        if (target === undefined) {
          problems.push(
            `${item.name}: ${file.path} imports missing ${specifier}`,
          )
          continue
        }
        const providers = owners.get(target)
        if (providers === undefined) {
          problems.push(
            `${item.name}: ${file.path} imports ${target}, which no registry item ships`,
          )
          continue
        }
        if (![...providers].some(provider => closure.has(provider)))
          problems.push(
            `${item.name}: ${file.path} imports ${target} from ${[...providers].join(' or ')}, which is not in its registryDependencies`,
          )
      }
    }
  }
  assert.deepEqual(problems, [])
})

test('registryDependencies name existing items', () => {
  const missing = registry.items.flatMap(item =>
    (item.registryDependencies ?? [])
      .filter(dependency => dependency.startsWith(NAMESPACE))
      .filter(dependency => !published.has(dependency.slice(NAMESPACE.length)))
      .map(dependency => `${item.name} -> ${dependency}`),
  )
  assert.deepEqual(missing, [])
})
