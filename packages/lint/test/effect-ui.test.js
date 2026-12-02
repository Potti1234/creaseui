import assert from 'node:assert/strict'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { Linter } from 'eslint'
import ts from 'typescript'
import tseslint from 'typescript-eslint'

import { createStrictContext, plugin } from '../index.js'
import { createRenderExports } from '../lib/strict/render-exports.js'

const rootDir = fileURLToPath(new URL('../../../effect-ui/', import.meta.url))
const strict = createStrictContext({
  rootDir,
  typeInformation: 'syntactic',
  manifest: {
    schemaVersion: 1,
    policyVersion: 'crease-default-v1',
    renderer: 'tailwind',
    runtime: 'effect-ui',
    artifacts: [
      {
        id: 'crease-effect/effect-button',
        files: [
          { path: 'src/ui/button.ts', role: 'renderer', rawRendering: true },
        ],
        exports: [
          {
            file: 'src/ui/button.ts',
            name: 'Button',
            contract: 'control.button',
            builderArgument: 0,
            propsArgument: 1,
          },
        ],
      },
      {
        id: 'crease-effect/effect-input',
        files: [
          { path: 'src/ui/input.ts', role: 'renderer', rawRendering: true },
        ],
        exports: [
          {
            file: 'src/ui/input.ts',
            name: 'Input',
            contract: 'control.input',
            builderArgument: 0,
            propsArgument: 1,
          },
        ],
      },
    ],
  },
})
const filename = path.resolve(rootDir, 'src/lint-probe.ts')
const lint = (code, ruleNames, program) =>
  new Linter({ configType: 'flat', cwd: rootDir }).verify(
    code,
    [
      {
        files: ['**/*.ts'],
        languageOptions: {
          parser: tseslint.parser,
          ...(program === undefined
            ? {}
            : { parserOptions: { programs: [program] } }),
        },
        plugins: { crease: plugin },
        settings: { creaseui: strict },
        rules: Object.fromEntries(
          ruleNames.map(name => [`crease/${name}`, 'error']),
        ),
      },
    ],
    { filename },
  )

test('Effect UI recognizes named builders, fluent styles, and explicit custom tags', () => {
  const messages = lint(
    `
    import type { Html as Web } from '@effect/ui/html'
    export const view = <M>(helper: Web.H<M>, tag: string) => {
      const element = helper.el('input').attrs({ class: 'p-4' })
      return helper.div.style({ color: 'red' }).children(
        helper.el('x-thing').children(element), helper.el(tag),
      )
    }
  `,
    [
      'no-raw-controls',
      'no-raw-composition',
      'no-application-styles',
      'no-unverifiable-ui',
    ],
  )
  assert.deepEqual(
    messages.map(message => message.ruleId),
    [
      'crease/no-raw-controls',
      'crease/no-application-styles',
      'crease/no-application-styles',
      'crease/no-raw-composition',
      'crease/no-raw-composition',
      'crease/no-unverifiable-ui',
    ],
  )
})

test('Effect UI inferred views and installed variants are checked with TypeScript', () => {
  const code = `
    import { Html } from 'effect/ui/html'
    import { Schema } from 'effect'
    import { Button } from './ui/button'

    export const App = Html.component({
      name: 'LintProbe', model: Schema.Null, message: Schema.Null,
    }).make({
      init: () => null,
      update: () => null,
      view: h => h.div.children(Button(h, { variant: 'shiny' }).children('Upgrade')),
    })
  `
  const options = {
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    types: [],
    skipLibCheck: true,
    strict: true,
  }
  const host = ts.createCompilerHost(options)
  const original = host.getSourceFile
  host.getSourceFile = (file, ...args) =>
    path.resolve(file) === filename
      ? ts.createSourceFile(file, code, options.target, true)
      : original(file, ...args)
  const program = ts.createProgram([filename], options, host)
  const messages = lint(
    code,
    ['component-contract', 'no-raw-composition'],
    program,
  )
  assert.deepEqual(
    messages.map(message => message.ruleId),
    ['crease/no-raw-composition', 'crease/component-contract'],
  )
  assert.match(messages[1].message, /shiny.*variant/u)
})

test('Effect UI lint init can infer the installed builder and props order', () => {
  const file = path.resolve(rootDir, 'src/ui/button.ts')
  const record = createRenderExports({ rootDir, files: [file] })
    .of(file)
    .find(entry => entry.name === 'Button')
  assert.equal(record.builderArgument, 0)
  assert.equal(record.propsArgument, 1)
})

test('Effect UI lint rejects unstyled kit components from the monorepo', () => {
  const messages = lint(`import { Button } from 'effect/ui/kit'`, [
    'no-unapproved-renderer',
  ])
  assert.equal(messages.length, 1)
  assert.match(messages[0].message, /Button.*unstyled headless view/u)
})

test('a native builder passed as a component element is composition', () => {
  const messages = lint(
    `
    import type { Html as Web } from 'effect/ui/html'
    import { Button } from './ui/button'
    import { Input } from './ui/input'
    export const view = <M>(h: Web.H<M>) => [
      Input(h, {
        id: 'email',
        element: h.input.attrs({ type: 'email', autocomplete: 'email' }),
      }),
      Input(h, { id: 'time', element: (h.input.attr('type', 'time') as never) }),
      Button(h, { element: h.button.attr('type', 'submit') }),
      Input(h, { id: 'wrong', element: h.button }),
      Input(h, { id: 'other', control: h.input }),
      h.input.attrs({ type: 'email' }),
    ]
  `,
    ['no-raw-controls'],
  )
  assert.deepEqual(
    messages.map(message => [message.ruleId, message.line]),
    [
      ['crease/no-raw-controls', 12],
      ['crease/no-raw-controls', 13],
      ['crease/no-raw-controls', 14],
    ],
  )
})
