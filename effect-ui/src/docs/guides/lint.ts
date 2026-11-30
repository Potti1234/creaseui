import type { Html } from '@effect/ui/html'

import { CodeBlock } from '#components'
import {
  type LintCliRun,
  type LintDiagnostic,
} from '../../../../src/docs/lint/diagnostic'
import { LINT_CLI_OUTPUT } from '../../../../src/docs/lint/generated-diagnostics'
import { LINT_RULE_GROUPS } from '../../../../src/docs/lint/rules'
import type { DocsGuide, DocsMessage } from '../types'
import { effectCasesFor, effectLintCliCases } from './lint-cases'
import { effectLintDiagnostics } from './lint-diagnostics'
import { lintPreview } from './lint-previews'
import './lint.css'

const renderer =
  import.meta.env.MODE === 'stylex' || import.meta.env.MODE === 'pleat'
    ? import.meta.env.MODE
    : 'tailwind'
const cases = effectCasesFor(renderer)
const pathFor = (id: string) => `/docs/lint/${id}`
type Builder = Html.H<DocsMessage>

const ruleCopy = {
  'no-unapproved-renderer': {
    summary:
      'Headless Effect UI Kit components, implementation-only exports and other render libraries.',
  },
  'no-application-styles': {
    summary:
      'Fluent .class() and .style(), styling attributes, renderer authoring APIs and DOM mutations in application views.',
  },
  'form-association': {
    summary: 'A submit Button refers to a Form id absent from its own view.',
  },
  'no-foldkit-inline-style': {
    title: 'No inline styles',
    summary: 'Fluent .style() calls that bypass static styling.',
  },
} as const

export const lintRuleGroups = LINT_RULE_GROUPS.map(group => ({
  ...group,
  rules: group.rules.map(rule => ({
    ...rule,
    ...(ruleCopy[rule.id as keyof typeof ruleCopy] ?? {}),
  })),
}))

const exampleCode = (
  h: Builder,
  id: string,
  title: string,
  source: string,
  language = 'typescript',
) =>
  CodeBlock(h, {
    id,
    language,
    title,
    props: { code: source },
    container: 'section',
  })

const setup = (h: Builder) =>
  h.section.attr('id', 'setup').children(
    h.h2.children('Set up linting'),
    h.p.children(
      'Install the lint package from this checkout to use the Effect UI rules. From your Effect UI project, adjust the relative path to this repository and initialize the receipt after installing your components.',
    ),
    exampleCode(
      h,
      'lint-setup-commands',
      'Terminal',
      `npm install -D eslint typescript ../crease/packages/lint
npx creaseui-lint init --renderer ${renderer} --components src/ui/effect
npx eslint src
npx creaseui-lint doctor
npx creaseui-lint css`,
      'shell',
    ),
    h.p.children(
      'The receipt records the installed files and exports used by the strict rules. Initialize after installing additional components. The CSS, theme and scope checks inspect project files and apply to any renderer.',
    ),
  )

const overview: DocsGuide = {
  title: 'Lint rules',
  description:
    'Every rule Crease UI adds, with the bad UI pattern it catches, the diagnostic it reports and the pattern to use instead.',
  toc: [
    ['setup', 'Set up linting'],
    ...lintRuleGroups.map(group => [group.id, group.label] as const),
  ],
  view: h =>
    h.div.class('lint-overview').children(
      setup(h),
      ...lintRuleGroups.map(group =>
        h.section.attr('id', group.id).children(
          h.h2.children(group.label),
          h.p.class('docs-muted').children(group.description),
          h.ul.class('docs-compact-list').children(
            group.rules.map(rule =>
              h.li
                .key(rule.id)
                .attr('id', rule.id)
                .children(
                  h.a
                    .class('docs-inline-link lint-rule-title')
                    .attr('href', pathFor(rule.id))
                    .children(rule.title),
                  h.div
                    .class('docs-muted lint-rule-summary')
                    .children(rule.summary),
                ),
            ),
          ),
        ),
      ),
    ),
}

const sourceExcerpt = (source: string, diagnostic: LintDiagnostic) => {
  const line = source.split('\n')[diagnostic.line - 1] ?? ''
  const end =
    diagnostic.endLine === diagnostic.line
      ? diagnostic.endColumn
      : line.length + 1
  const width = Math.max(1, end - diagnostic.column)
  const gutter = `${diagnostic.line} | `
  return `${gutter}${line}\n${' '.repeat(gutter.length + diagnostic.column - 1)}${'^'.repeat(width)}`
}

const diagnosticPanel = (
  h: Builder,
  id: string,
  file: string,
  source: string,
  diagnostics: readonly LintDiagnostic[],
) =>
  h.div
    .class('lint-diagnostics')
    .attr('data-lint-diagnostics', id)
    .children(
      diagnostics.map((diagnostic, index) =>
        h.div
          .key(String(index))
          .class('lint-diagnostic')
          .children(
            h.span
              .class('lint-diagnostic-meta')
              .children(`${file}:${diagnostic.line}:${diagnostic.column}`),
            h.span.class('lint-diagnostic-rule').children(diagnostic.ruleId),
            h.span.children(diagnostic.message),
            h.pre
              .class('lint-diagnostic-source')
              .children(sourceExcerpt(source, diagnostic)),
          ),
      ),
    )

const terminal = (h: Builder, run: LintCliRun | undefined) =>
  run === undefined
    ? undefined
    : h.div
        .class('lint-diagnostics')
        .attr('data-lint-terminal', '')
        .children(
          h.pre
            .class('lint-terminal')
            .children(
              `$ ${run.command}\n${run.lines.join('\n')}\n(exit code ${run.exitCode})`,
            ),
        )

const panel = (
  h: Builder,
  item: {
    readonly id: string
    readonly rule: string
    readonly file: string
    readonly source: string
  },
  kind: 'bad' | 'good',
  diagnostics?: readonly LintDiagnostic[],
  run?: LintCliRun,
) => {
  const bad = kind === 'bad'
  return h.div
    .class('lint-example-panel')
    .attr('data-lint-example', `${item.id}-${kind}`)
    .children(
      h.div
        .class('lint-example-heading')
        .children(
          h.span.class(`lint-kind lint-${kind}`).children(bad ? 'Bad' : 'Good'),
          bad ? 'What the code renders' : 'After the fix',
        ),
      h.div
        .class('lint-example-preview')
        .children(lintPreview(h, item.id, item.rule, bad)),
      exampleCode(
        h,
        `lint-${item.id}-${kind}`,
        item.file,
        item.source,
        item.file.endsWith('.css') ? 'css' : 'typescript',
      ),
      diagnostics === undefined
        ? undefined
        : diagnosticPanel(h, item.id, item.file, item.source, diagnostics),
      terminal(h, run),
    )
}

const exampleSection = (
  h: Builder,
  id: string,
  title: string,
  description: string,
  ...examples: ReturnType<typeof panel>[]
) =>
  h.section
    .class('lint-example-case')
    .attr('id', id)
    .children(
      h.div
        .class('lint-case-header')
        .children(
          h.h2.children(title),
          h.p.class('docs-muted').children(description),
        ),
      h.div.class('lint-example-compare').children(examples),
    )

const detail = (
  rule: (typeof lintRuleGroups)[number]['rules'][number],
  category: string,
): DocsGuide => {
  const local = cases.filter(item => item.rule === rule.id)
  const cli = effectLintCliCases.filter(item => item.check === rule.id)
  const available = (['tailwind', 'stylex', 'pleat'] as const).filter(
    other =>
      other !== renderer &&
      effectCasesFor(other).some(item => item.rule === rule.id),
  )
  const rendererNames = {
    tailwind: 'Tailwind',
    stylex: 'StyleX',
    pleat: 'Pleat',
  }
  return {
    title: rule.title,
    description: category,
    toc: [
      ['overview', 'Overview'],
      ...[...local, ...cli].map(item => [item.id, item.title] as const),
    ],
    view: h =>
      h.div.class('lint-reference').children(
        h.p.attr('id', 'overview').class('docs-muted').children(rule.summary),
        local.length === 0 && cli.length === 0 && available.length > 0
          ? h.p
              .class('lint-renderer-note')
              .children(
                `This rule checks ${available.map(other => rendererNames[other]).join(' and ')} component source.`,
              )
          : undefined,
        ...local.map(item =>
          exampleSection(
            h,
            item.id,
            item.title,
            item.description,
            panel(
              h,
              { ...item, source: item.bad },
              'bad',
              effectLintDiagnostics[`${item.rule}/${item.id}/${renderer}`],
            ),
            panel(h, { ...item, source: item.good }, 'good'),
          ),
        ),
        ...cli.map(item => {
          const run = LINT_CLI_OUTPUT[`${item.check}/${item.id}`]
          return exampleSection(
            h,
            item.id,
            item.title,
            item.description,
            panel(
              h,
              {
                id: item.id,
                rule: item.check,
                file: item.bad.path,
                source: item.bad.contents,
              },
              'bad',
              undefined,
              run?.bad,
            ),
            panel(
              h,
              {
                id: item.id,
                rule: item.check,
                file: item.good.path,
                source: item.good.contents,
              },
              'good',
              undefined,
              run?.good,
            ),
          )
        }),
      ),
  }
}

export const lintGuides: Readonly<Record<string, DocsGuide>> = {
  '/docs/lint': overview,
  ...Object.fromEntries(
    lintRuleGroups.flatMap(group =>
      group.rules.map(rule => [pathFor(rule.id), detail(rule, group.label)]),
    ),
  ),
}
