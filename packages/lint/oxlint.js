import { existsSync } from 'node:fs'
import path from 'node:path'

import { creaseui as eslintCreaseui } from './creaseui.js'
import {
  constrainedStylex as eslintConstrainedStylex,
  pleat as eslintPleat,
  stylex as eslintStylex,
  tailwind as eslintTailwind,
} from './index.js'

const pluginSpecifiers = {
  crease: '@creaseui/lint',
  shadcn: import.meta.resolve('@shadcn/lint'),
  '@stylexjs': import.meta.resolve('@stylexjs/eslint-plugin'),
}

const oxlintConfig = (entries, settings) => ({
  jsPlugins: [
    ...new Set(entries.flatMap(entry => Object.keys(entry.plugins))),
  ].map(name => ({ name, specifier: pluginSpecifiers[name] })),
  ...(settings === undefined ? {} : { settings }),
  overrides: entries.map(({ files, ignores, rules }) => ({
    files,
    ...(ignores?.length ? { excludeFiles: ignores } : {}),
    rules,
  })),
})

/** Reuse the receipt and file grants with Oxlint's syntax-only JS plugin API. */
export const creaseui = options => {
  const tsconfig =
    options.tsconfig ??
    (typeof options.rootDir === 'string' &&
    existsSync(path.join(options.rootDir, 'tsconfig.json'))
      ? 'tsconfig.json'
      : undefined)
  const settings = { ...options, tsconfig }
  const entries = eslintCreaseui({ ...settings, typeInformation: 'syntactic' })
  return oxlintConfig(
    entries.filter(entry => entry.rules !== undefined),
    { creaseuiOxlint: settings },
  )
}

const rendererConfig = entry => oxlintConfig([entry], entry.settings)

export const tailwind = options => rendererConfig(eslintTailwind(options))
export const stylex = options => rendererConfig(eslintStylex(options))
export const pleat = options => rendererConfig(eslintPleat(options))
export const constrainedStylex = options =>
  rendererConfig(eslintConstrainedStylex(options))
