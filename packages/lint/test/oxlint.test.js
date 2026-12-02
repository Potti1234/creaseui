import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

const fixture = fileURLToPath(
  new URL('./fixtures/strict-app/', import.meta.url),
)
const plugin = pathToFileURL(
  fileURLToPath(new URL('../index.js', import.meta.url)),
).href

let oxlint = null
try {
  oxlint = path.join(
    path.dirname(createRequire(import.meta.url).resolve('oxlint/package.json')),
    'bin/oxlint',
  )
} catch {
  /* Oxlint is a repository dev dependency, not a package dependency. */
}

/* Runs the real Oxlint CLI so the rules see Oxlint's AST (which uses null
   where ESLint omits optional fields) and Oxlint's option validation. */
const runOxlint = (files, rules) => {
  const root = mkdtempSync(path.join(tmpdir(), 'creaseui-oxlint-'))
  try {
    cpSync(fixture, root, { recursive: true })
    for (const [file, source] of Object.entries(files))
      writeFileSync(path.join(root, file), source)
    writeFileSync(
      path.join(root, '.oxlintrc.json'),
      JSON.stringify({
        categories: { correctness: 'off' },
        jsPlugins: [{ name: 'crease', specifier: plugin }],
        settings: {
          creaseuiOxlint: { rootDir: root, tsconfig: 'tsconfig.json' },
        },
        rules,
      }),
    )
    const result = spawnSync(
      process.execPath,
      [
        oxlint,
        '-c',
        '.oxlintrc.json',
        '--format',
        'json',
        ...Object.keys(files),
      ],
      { cwd: root, encoding: 'utf8' },
    )
    const output = result.stdout.trim()
    assert.ok(output.startsWith('{'), result.stdout + result.stderr)
    return JSON.parse(output).diagnostics.map(
      ({ code, message }) => `${code}: ${message}`,
    )
  } finally {
    rmSync(root, { force: true, recursive: true })
  }
}

const VIEW = `import type { HtmlBuilder } from 'foldkit/html'
export const view = <M>({ div, main, p }: HtmlBuilder<M>) =>
  main([], [div([], [p([], ['Text'])])])
export const plain = ({ section }: { section: () => void }) => section()
`

test(
  'Oxlint: destructured parameters with and without annotations lint',
  { skip: oxlint === null && 'oxlint is not installed' },
  () => {
    const diagnostics = runOxlint(
      { 'src/view.ts': VIEW },
      { 'crease/no-raw-composition': 'error' },
    )
    assert.deepEqual(
      diagnostics.map(line => /`(\w+)`/u.exec(line)?.[1]).sort(),
      ['div', 'main', 'p'],
      diagnostics.join('\n'),
    )
  },
)

test(
  'Oxlint: allowElements accepts project-approved semantic elements',
  { skip: oxlint === null && 'oxlint is not installed' },
  () => {
    const diagnostics = runOxlint(
      {
        'src/view.ts': VIEW,
        'src/controls.ts': `import type { HtmlBuilder } from 'foldkit/html'
export const view = <M>(h: HtmlBuilder<M>) => h.input([], [])
`,
      },
      {
        'crease/no-raw-composition': [
          'error',
          { allowElements: ['div', 'main'] },
        ],
        'crease/no-raw-controls': ['error', { allowElements: [] }],
      },
    )
    assert.equal(diagnostics.length, 2, diagnostics.join('\n'))
    assert.match(diagnostics.join('\n'), /no-raw-composition\): Raw `p`/u)
    assert.match(diagnostics.join('\n'), /no-raw-controls\): Raw `input`/u)
  },
)
