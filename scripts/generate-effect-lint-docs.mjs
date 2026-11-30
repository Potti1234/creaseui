import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

import { Linter } from 'eslint'
import tseslint from 'typescript-eslint'

import { pleatPropLimits, stylexPropLimits } from '../eslint.config.js'
import { effectCasesFor } from '../effect-ui/src/docs/guides/lint-cases.ts'
import {
  constrainedStylex,
  createStrictContext,
  pleat,
  plugin,
  stylex,
  tailwind,
} from '../packages/lint/index.js'

const output = new URL(
  '../effect-ui/src/docs/guides/lint-diagnostics.ts',
  import.meta.url,
)
const rendererPaths = ['tailwind', 'stylex', 'pleat']
const strictRules = [
  'no-raw-controls',
  'no-raw-composition',
  'no-unapproved-renderer',
  'no-application-styles',
  'component-contract',
  'no-unverifiable-ui',
]
const componentImports = ['^@/ui/effect/(?:ui|stylex|pleat)(?:/|$)']
const parent = path.resolve(tmpdir())
const fixture = mkdtempSync(path.join(parent, 'crease-effect-lint-'))
const write = (filename, source) => {
  const destination = path.join(fixture, filename)
  mkdirSync(path.dirname(destination), { recursive: true })
  writeFileSync(destination, source)
}

const installedComponents = {
  Button: ['button', 'control.button'],
  Form: ['form', 'composition.form'],
  Heading: ['heading', 'typography.heading'],
  Icon: ['icon', 'adapter.icon'],
  Link: ['link', 'navigation.link'],
  Text: ['text', 'typography.text'],
  VStack: ['stack', 'composition.stack'],
}

// Each synthetic receipt represents a project with the documented components
// installed. The parser checks the actual snippets and their fluent builders.
const prepare = renderer => {
  const directory = 'src/ui/effect'
  const stub = name => `export const ${name} = () => undefined\n`
  const files = new Map()
  for (const [name, [slug, contract]] of Object.entries(installedComponents)) {
    const file =
      renderer === 'tailwind'
        ? `${directory}/ui/${slug}.ts`
        : `${directory}/${renderer}/index.ts`
    const record = files.get(file) ?? { content: '', exports: [] }
    record.content += stub(name)
    record.exports.push({
      contract,
      file,
      name,
      propsArgument: 1,
      builderArgument: 0,
      ...(name === 'Button'
        ? {
            variants: {
              variant: [
                'default',
                'outline',
                'ghost',
                'secondary',
                'link',
                'destructive',
              ],
            },
          }
        : {}),
    })
    files.set(file, record)
  }
  for (const [file, { content }] of files) write(file, content)
  write(
    'tsconfig.json',
    JSON.stringify({
      compilerOptions: {
        module: 'ESNext',
        moduleResolution: 'Bundler',
        paths: { '@/*': ['./src/*'] },
      },
    }),
  )
  return createStrictContext({
    rootDir: fixture,
    renderer,
    tsconfig: './tsconfig.json',
    typeInformation: 'syntactic',
    manifest: {
      schemaVersion: 1,
      policyVersion: 'crease-default-v1',
      renderer,
      artifacts: [...files].map(([file, record]) => ({
        id: file,
        files: [{ path: file, role: 'renderer', rawRendering: true }],
        exports: record.exports,
      })),
    },
  })
}

const ruleFor = rule =>
  `${['no-raw-colors', 'no-arbitrary-values'].includes(rule) ? 'shadcn' : 'crease'}/${rule}`
const lint = (item, strict, rendererConfig, source) => {
  const ruleId = ruleFor(item.rule)
  const { plugins, rules, settings } = rendererConfig
  const authoring = item.setup !== 'strict'
  return new Linter({ configType: 'flat', cwd: fixture })
    .verify(
      source,
      [
        {
          files: ['**/*.ts'],
          languageOptions: { parser: tseslint.parser, sourceType: 'module' },
          plugins: authoring ? plugins : { crease: plugin },
          settings: authoring ? (settings ?? {}) : { creaseui: strict },
          rules: authoring
            ? { [ruleId]: rules[ruleId] ?? 'error' }
            : Object.fromEntries(
                strictRules.map(rule => [`crease/${rule}`, 'error']),
              ),
        },
      ],
      { filename: path.join(fixture, item.file) },
    )
    .map(diagnostic => ({
      ruleId: diagnostic.ruleId ?? 'parse',
      message: diagnostic.message,
      line: diagnostic.line,
      column: diagnostic.column,
      endLine: diagnostic.endLine ?? diagnostic.line,
      endColumn: diagnostic.endColumn ?? diagnostic.column + 1,
    }))
}

const problems = []
const diagnostics = {}
const options = { componentImports, inlineStyles: 'forbid' }
try {
  for (const renderer of rendererPaths) {
    const strict = prepare(renderer)
    const first = {
      tailwind: tailwind(options),
      stylex: stylex({ ...options, propLimits: stylexPropLimits }),
      pleat: pleat({
        ...options,
        propLimits: pleatPropLimits,
        tokenFiles: ['/tokens', '/theme'],
      }),
    }
    for (const item of effectCasesFor(renderer)) {
      const key = `${item.rule}/${item.id}/${renderer}`
      const config =
        item.setup === 'constrained'
          ? constrainedStylex({ files: ['**/*.ts'] })
          : first[renderer]
      const bad = lint(item, strict, config, item.bad)
      const good = lint(item, strict, config, item.good)
      if (
        !bad.some(
          message =>
            message.ruleId === ruleFor(item.rule) &&
            message.message.includes(item.expect),
        )
      )
        problems.push(
          `${key}: expected ${ruleFor(item.rule)} (${item.expect}), saw ${JSON.stringify(bad)}`,
        )
      if (good.length > 0)
        problems.push(`${key}: good example reported ${JSON.stringify(good)}`)
      diagnostics[key] = bad
    }
  }
  if (problems.length > 0) {
    console.error(problems.join('\n'))
    process.exitCode = 1
  } else {
    const contents = `// Generated by scripts/generate-effect-lint-docs.mjs.\nimport type { LintDiagnostic } from '../../../../src/docs/lint/diagnostic'\n\nexport const effectLintDiagnostics: Readonly<Record<string, readonly LintDiagnostic[]>> = ${JSON.stringify(diagnostics, null, 2)}\n`
    if (process.argv.includes('--check')) {
      const existing = (await import(output.href)).effectLintDiagnostics
      if (JSON.stringify(existing) !== JSON.stringify(diagnostics)) {
        console.error('Effect UI lint diagnostics are stale.')
        process.exitCode = 1
      }
    } else {
      writeFileSync(output, contents)
      console.log(
        `Verified and generated ${Object.keys(diagnostics).length} Effect UI lint cases.`,
      )
    }
  }
} finally {
  const relative = path.relative(parent, fixture)
  if (
    path.dirname(relative) === '.' &&
    relative.startsWith('crease-effect-lint-')
  )
    rmSync(fixture, { recursive: true, force: true })
}
