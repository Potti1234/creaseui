import { UiSchema, type View } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import { Badge, Button, CodeBlock, Icon } from '#components'
import {
  DECISIONS,
  enforcedCount,
  isPlanned,
} from '../../../../src/docs/tutorial/guide/chapters/03/data'
import {
  byClass,
  overrides,
  OWNER_LABEL,
  SORT_ITEMS,
} from '../../../../src/docs/tutorial/guide/chapters/05/data'
import {
  LAYERS,
  PLACEMENT,
} from '../../../../src/docs/tutorial/guide/chapters/06/data'
import {
  PARTS,
  REQUESTS,
} from '../../../../src/docs/tutorial/guide/chapters/07/data'
import lintStrict from '../../../../src/docs/tutorial/guide/generated/02/lint-02-strict.txt?raw'
import lintMigration from '../../../../src/docs/tutorial/guide/generated/02/lint-02.txt?raw'
import receipt from '../../../../src/docs/tutorial/guide/generated/02/receipt.json'
import regressions from '../../../../src/docs/tutorial/guide/generated/09/break-it-final.json'
import firstRegressions from '../../../../src/docs/tutorial/guide/generated/09/break-it-first.json'
import layerResults from '../../../../src/docs/tutorial/guide/generated/10/layers.json'
import ruleBroken from '../../../../src/docs/tutorial/guide/generated/11/rule-broken.txt?raw'
import ruleTests from '../../../../src/docs/tutorial/guide/generated/11/rule-tests.txt?raw'
import ruleFixtures from '../../../../src/docs/tutorial/guide/generated/11/one-primary-action.test.ts.txt?raw'
import agentADiff from '../../../../src/docs/tutorial/guide/generated/12/bugs-a.diff?raw'
import agentBDiff from '../../../../src/docs/tutorial/guide/generated/12/bugs-b.diff?raw'
import agentCDiff from '../../../../src/docs/tutorial/guide/generated/12/bugs-c.diff?raw'
import deprecatedDiff from '../../../../src/docs/tutorial/guide/generated/14/step1-collection.diff?raw'
import migratedDiff from '../../../../src/docs/tutorial/guide/generated/14/step2-views.diff?raw'
import removedDiff from '../../../../src/docs/tutorial/guide/generated/14/step3-collection.diff?raw'
import tailwindButton from '../../ui/button.ts?raw'
import stylexComponents from '../../stylex/index.ts?raw'
import pleatComponents from '../../pleat/index.ts?raw'
import contrastTokens from '../../../../src/docs/tutorial/guide/generated/04/contrast-tokens.json'
import type { DocsMessage } from '../types'

const Selected = UiSchema.TaggedEnum({ Picked: { index: Schema.Int } })
type Selection = typeof Selected.Type

const selectedPanel = (
  name: string,
  label: string,
  options: readonly string[],
  render: (h: Html.H<Selection>, index: number) => View.Input<Selection>,
  columns?: string,
) =>
  Html.component({
    name,
    model: Schema.Int,
    message: Selected,
  }).make({
    init: () => 0,
    update: {
      Picked: ($, { index }) =>
        options[index] === undefined ? $.model : index,
    },
    view: (h, index) =>
      h.div.class('flex flex-col gap-4').children(
        h.div
          .class(
            columns ??
              'flex w-fit max-w-full flex-wrap rounded-lg border border-border bg-background p-0.5 text-[13px]',
          )
          .attrs({ role: 'group', 'aria-label': label })
          .children(
            options.map((option, optionIndex) =>
              h.button
                .key(String(optionIndex))
                .class(
                  columns === undefined
                    ? 'rounded-md px-3 py-1 font-medium transition-colors'
                    : 'flex flex-col items-start gap-0.5 rounded-xl px-4 py-3 text-start',
                  index === optionIndex
                    ? 'bg-foreground text-background'
                    : columns === undefined
                      ? 'text-muted-foreground hover:text-foreground'
                      : 'bg-background text-foreground ring-1 ring-border hover:ring-foreground/30',
                )
                .attrs({
                  type: 'button',
                  'aria-pressed': index === optionIndex ? 'true' : 'false',
                })
                .on('click', Selected.Picked({ index: optionIndex }))
                .children(
                  columns === undefined
                    ? undefined
                    : h.span
                        .class('text-[11.5px] opacity-70')
                        .children('Layer ', String(optionIndex + 1)),
                  h.span
                    .class(
                      columns === undefined
                        ? undefined
                        : 'text-[15px] font-semibold',
                    )
                    .children(option),
                ),
            ),
          ),
        render(h, index),
      ),
  })

type Screenshot = {
  readonly src: string
  readonly alt: string
  readonly caption?: string
}
const screenshot = <Msg>(h: Html.H<Msg>, { src, alt, caption }: Screenshot) =>
  h.div
    .class(
      'overflow-hidden rounded-xl bg-background shadow-[0_0_0_1px_var(--border),0_8px_24px_-12px_rgb(0_0_0/0.18)]',
    )
    .children(
      caption === undefined
        ? undefined
        : h.div
            .class(
              'border-b border-border/70 bg-muted/40 px-3 py-1.5 font-mono text-[11.5px] text-muted-foreground',
            )
            .children(caption),
      h.img.class('block w-full').attrs({ src, alt, loading: 'lazy' }),
    )

const screens = (
  name: string,
  label: string,
  options: readonly (Screenshot & { readonly title: string })[],
) =>
  selectedPanel(
    name,
    label,
    options.map(option => option.title),
    (h, index) => {
      const image = options[index]
      return image === undefined ? null : screenshot(h, image)
    },
  )

const FinishedApp = screens('TutorialFinishedApp', 'Screen', [
  {
    title: 'All issues',
    src: '/shots/01/final-list.png',
    alt: 'All issues as a list grouped by status',
    caption: 'creaseui-demo · chapter-14',
  },
  {
    title: 'Team board',
    src: '/shots/01/final-board.png',
    alt: 'The Engineering team’s issues as a board grouped by status',
    caption: 'creaseui-demo · chapter-14',
  },
  {
    title: 'Command menu',
    src: '/shots/01/final-composer.png',
    alt: 'The command menu filtered by a search',
    caption: 'creaseui-demo · chapter-14',
  },
])

const ThreeViews = screens('TutorialFirstViews', 'View', [
  {
    title: 'All issues',
    src: '/shots/chapter-02-all.png',
    alt: 'All issues at chapter 2',
    caption: 'creaseui-demo · chapter-02 · All issues',
  },
  {
    title: 'My issues',
    src: '/shots/chapter-02-mine.png',
    alt: 'My issues at chapter 2',
    caption: 'creaseui-demo · chapter-02 · My issues',
  },
  {
    title: 'Search',
    src: '/shots/chapter-02-search.png',
    alt: 'Search at chapter 2',
    caption: 'creaseui-demo · chapter-02 · Search',
  },
])

const ThemeComparison = screens('TutorialThemeComparison', 'Tag', [
  {
    title: 'Chapter 3: crease default',
    src: '/shots/chapter-02-all.png',
    alt: 'All issues at chapter 3',
    caption: 'creaseui-demo · chapter-03 · All issues',
  },
  {
    title: 'Chapter 4: generated theme',
    src: '/shots/chapter-04-all.png',
    alt: 'All issues at chapter 4',
    caption: 'creaseui-demo · chapter-04 · All issues',
  },
])

const BoardComparison = screens('TutorialBoardComparison', 'Stage', [
  {
    title: 'The proposal (chapter 12)',
    src: '/shots/12/board.png',
    alt: 'The proposed board at 1280 pixels, with two columns cut off',
  },
  {
    title: 'After review (chapter 13)',
    src: '/shots/13/board-1280.png',
    alt: 'The adopted board at 1280 pixels, with all five columns visible',
  },
])

const BarComparison = selectedPanel(
  'TutorialBarComparison',
  'Page',
  ['All issues', 'A team', 'My issues', 'Search'],
  (h, index) => {
    const page = ['all', 'team', 'mine', 'search'][index] ?? 'all'
    return h.div.class('grid gap-4').children(
      screenshot(h, {
        src: '/shots/14/before-' + page + '.png',
        alt: 'The ' + page + ' bar at chapter 13',
        caption: 'chapter-13 · controls',
      }),
      screenshot(h, {
        src: '/shots/14/after-' + page + '.png',
        alt: 'The ' + page + ' bar at chapter 14',
        caption: 'chapter-14 · display, actions',
      }),
    )
  },
)

const SidebarComparison = selectedPanel(
  'TutorialSidebarComparison',
  'Theme',
  ['Light', 'Dark'],
  (h, index) => {
    const theme = index === 0 ? 'light' : 'dark'
    return h.div.class('grid grid-cols-2 gap-4 sm:gap-8').children(
      h.div.class('max-w-64').children(
        screenshot(h, {
          src: '/shots/15/before-' + theme + '.png',
          alt: 'The sidebar at chapter 14, ' + theme + ' theme',
          caption: 'chapter-14 · local indent option',
        }),
      ),
      h.div.class('max-w-64').children(
        screenshot(h, {
          src: '/shots/15/after-' + theme + '.png',
          alt: 'The sidebar at chapter 15, ' + theme + ' theme',
          caption: 'chapter-15 · sidebar sub-menu',
        }),
      ),
    )
  },
)

const appearanceAdapter = (source: string) =>
  source
    .slice(
      source.indexOf('const buttonClasses:'),
      source.indexOf('export const ButtonLink'),
    )
    .trim()

const rendererSources = [
  { title: 'src/ui/button.ts', source: tailwindButton },
  {
    title: 'src/stylex/index.ts · Button adapter',
    source: appearanceAdapter(stylexComponents),
  },
  {
    title: 'src/pleat/index.ts · Button adapter',
    source: appearanceAdapter(pleatComponents),
  },
]
const RendererComparison = selectedPanel(
  'TutorialRendererComparison',
  'Renderer',
  ['Tailwind', 'StyleX', 'Pleat'],
  (h, index) => {
    const file = rendererSources[index]
    return file === undefined
      ? null
      : CodeBlock(h, {
          id: 'tutorial-renderer-button-' + String(index),
          title: file.title,
          language: 'typescript',
          width: '100%',
          maxHeight: 360,
          props: { code: file.source.trimEnd() },
        })
  },
)

const layers = [
  {
    name: 'Foundation',
    crease:
      'Components with Effect UI kit behaviors, styling, theme tokens and the source registry.',
    own: 'Which components you install and which renderer you use.',
    files: [
      'src/ui/*.ts (22 components)',
      'src/lib/*.ts (14 implementations)',
      'src/styles.css (crease theme)',
      'vendor/creaseui-lint-0.1.0.tgz',
    ],
  },
  {
    name: 'Product system',
    crease:
      'The preset compiler, the receipt format, the strict lint policy and examples like this guide.',
    own: 'The theme values, component variants, named patterns, rules and exceptions.',
    files: [
      'src/theme/tokens.css, geometry.css, mode.ts',
      'src/design/*.ts (11 patterns and the glyphs)',
      'crease.lock.json (allowed values)',
      'eslint.config.js, policy/product-policy.js',
      'tooling/eslint-plugin-crease-tasks (one custom rule)',
      'design-system/*.md (decisions, patterns, change records)',
      'AGENTS.md',
    ],
  },
  {
    name: 'Application',
    crease: 'The checks that keep this layer inside the design system.',
    own: 'Domain data, component state, workflows and features.',
    files: [
      'src/domain.ts',
      'src/model.ts',
      'src/storage.ts',
      'src/features/*.ts (5 views)',
      'src/view.ts',
      'src/main.ts',
    ],
  },
]
const Layers = selectedPanel(
  'TutorialDesignLayers',
  'Layer',
  layers.map(layer => layer.name),
  (h, index) => {
    const layer = layers[index]
    if (layer === undefined) return null
    const column = (heading: string, body: View.Input<Selection>) =>
      h.div
        .class('flex flex-col gap-1.5')
        .children(
          h.div
            .class(
              'text-[11.5px] font-semibold tracking-[0.08em] text-muted-foreground uppercase',
            )
            .children(heading),
          body,
        )
    return h.div
      .class(
        'grid gap-4 rounded-xl bg-background p-4 text-[14px] leading-relaxed shadow-[0_0_0_1px_var(--border)] sm:grid-cols-3',
      )
      .children(
        column('crease supplies', h.p.children(layer.crease)),
        column('You own', h.p.children(layer.own)),
        column(
          'In Crease Tasks',
          h.ul
            .class('flex flex-col gap-1 font-mono text-xs')
            .children(layer.files.map(file => h.li.key(file).children(file))),
        ),
      )
  },
  'grid gap-2 sm:grid-cols-3',
)

const SurfaceContrast = selectedPanel(
  'TutorialSurfaceContrast',
  'Surface contrast',
  ['surfaceContrast 22 (default)', 'surfaceContrast 6 (Crease Tasks)'],
  (h, index) => {
    const color = (token: string) =>
      contrastTokens.find(row => row.token === token)?.[
        index === 0 ? 'c22' : 'c6'
      ] ?? 'transparent'
    return h.div.class('grid gap-4 sm:grid-cols-[1.3fr_1fr]').children(
      h.div
        .class(
          'flex overflow-hidden rounded-xl shadow-[0_0_0_1px_var(--border)]',
        )
        .style({
          background: color('--background'),
          color: color('--foreground'),
        })
        .children(
          h.div
            .class('flex w-[34%] flex-col gap-2 p-3')
            .style({
              background: color('--sidebar'),
              borderRight: '1px solid ' + color('--border'),
            })
            .children(
              ['70%', '55%', '62%'].map(width =>
                h.div
                  .key(width)
                  .class('h-2 rounded-full bg-foreground/35')
                  .style({ width }),
              ),
            ),
          h.div.class('min-w-0 flex-1').children(
            [
              'In Progress',
              'Assignee picker filters by name',
              'Draft survives closing the composer',
              'Todo',
              'Search matches issue identifiers',
            ].map((row, rowIndex) =>
              h.div
                .key(row)
                .class('truncate px-3 py-2 text-xs')
                .style({
                  background:
                    rowIndex === 0 || rowIndex === 3
                      ? color('--muted')
                      : color('--background'),
                  borderBottom: '1px solid ' + color('--border'),
                })
                .children(row),
            ),
          ),
        ),
      h.div.class('grid gap-1.5').children(
        ['--background', '--sidebar', '--muted', '--border', '--primary'].map(
          token =>
            h.div
              .key(token)
              .class(
                'flex min-w-0 items-center gap-2.5 rounded-lg bg-background px-2.5 py-1.5 shadow-[0_0_0_1px_var(--border)]',
              )
              .children(
                h.div
                  .class('size-6 shrink-0 rounded-md border border-border')
                  .style({ background: color(token) }),
                h.div
                  .class('grid min-w-0 font-mono text-[11px]')
                  .children(
                    token,
                    h.span
                      .class('truncate text-muted-foreground')
                      .children(color(token)),
                  ),
              ),
        ),
      ),
    )
  },
)

const Flow = UiSchema.TaggedEnum({
  ChangedFlow: { index: Schema.Int },
  ChangedStep: { index: Schema.Int },
})
type FlowMessage = typeof Flow.Type
const flowSteps = [
  [
    [
      'Open',
      'The row asks its Effect UI Dropdown Menu to open.',
      "picker: null → 'CRE-131-status'",
    ],
    [
      'Choose',
      'Choosing In Progress emits Picked with the new value. The menu asks to close.',
      "Picked { value: 'in_progress' }",
    ],
    [
      'Commit',
      'The update moves the issue to In Progress immediately.',
      "issues[CRE-131].status: 'todo' → 'in_progress'",
    ],
    [
      'Save',
      'The same update runs the save command with the changed issues.',
      'run(SaveIssues.make({ issues, nextNumber }))',
    ],
    [
      'Confirm',
      'The command reports Saved or Failed. A failed save offers Retry.',
      "notice: null | 'Could not save changes'",
    ],
  ],
  [
    [
      'Open',
      'The New issue trigger opens the Effect UI Dialog and focuses the title field.',
      'composerOpen: false → true',
    ],
    [
      'Type',
      'Each keystroke edits the draft. The issue list is unchanged.',
      "draft.title: '' → 'Show a toast after creating an issue'",
    ],
    [
      'Close',
      'Escape closes the dialog. The draft remains in the component model.',
      'composerOpen: true → false; draft unchanged',
    ],
    [
      'Create',
      'An empty title produces an error. A valid title adds the issue, clears the draft and closes the dialog.',
      'issues: [CRE-143, …]; nextNumber: 143 → 144',
    ],
    [
      'Save',
      'Creating an issue runs the same save command as editing a status.',
      'run(SaveIssues.make({ issues, nextNumber }))',
    ],
  ],
] as const

export const TutorialStepper = Html.component({
  name: 'TutorialWorkflowSteps',
  model: Schema.Struct({ flow: Schema.Int, step: Schema.Int }),
  message: Flow,
}).make({
  init: () => ({ flow: 0, step: 0 }),
  update: {
    ChangedFlow: ($, { index }) => $.evolve({ flow: index, step: 0 }),
    ChangedStep: ($, { index }) => $.evolve({ step: index }),
  },
  view: (h, model) => {
    const steps = flowSteps[model.flow] ?? flowSteps[0]
    const current = steps[model.step] ?? steps[0]
    return h.div.class('flex flex-col gap-4').children(
      h.div
        .class(
          'flex w-fit max-w-full flex-wrap rounded-lg border border-border bg-background p-0.5 text-[13px]',
        )
        .attrs({ role: 'group', 'aria-label': 'Flow' })
        .children(
          ['Change a status', 'Create an issue'].map((label, index) =>
            h.button
              .key(label)
              .class(
                'rounded-md px-3 py-1 font-medium',
                model.flow === index
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground',
              )
              .attrs({
                type: 'button',
                'aria-pressed': model.flow === index ? 'true' : 'false',
              })
              .on('click', Flow.ChangedFlow({ index }))
              .children(label),
          ),
        ),
      h.ol.class('grid grid-cols-2 gap-1.5 min-[440px]:grid-cols-5').children(
        steps.map(([label], index) =>
          h.li.key(label).children(
            h.button
              .class(
                'flex h-full w-full flex-col items-start rounded-lg px-2.5 py-2 text-left',
                model.step === index
                  ? 'bg-foreground text-background'
                  : 'bg-background text-foreground ring-1 ring-border',
              )
              .attrs({
                type: 'button',
                'aria-pressed': model.step === index ? 'true' : 'false',
              })
              .on('click', Flow.ChangedStep({ index }))
              .children(
                h.span
                  .class('font-mono text-[11px] opacity-70')
                  .children(String(index + 1)),
                h.span.class('text-[13.5px] font-semibold').children(label),
              ),
          ),
        ),
      ),
      h.div
        .class(
          'flex flex-col gap-3 rounded-xl bg-background p-4 shadow-[0_0_0_1px_var(--border)]',
        )
        .children(
          h.p.class('text-[14.5px] leading-relaxed').children(current[1]),
          h.div
            .class('rounded-lg bg-muted/50 px-3 py-2 font-mono text-xs')
            .children(
              h.span.class('mr-2 text-muted-foreground').children('Model'),
              current[2],
            ),
          h.div
            .class('flex justify-between')
            .children(
              stepButton(h, '← Previous', model.step - 1, model.step === 0),
              stepButton(
                h,
                'Next →',
                model.step + 1,
                model.step === steps.length - 1,
              ),
            ),
        ),
    )
  },
})

const stepButton = (
  h: Html.H<FlowMessage>,
  label: string,
  index: number,
  disabled: boolean,
) =>
  h.button
    .class('text-[13px] font-medium text-primary disabled:opacity-40')
    .attrs({ type: 'button', disabled: disabled ? '' : undefined })
    .on('click', Flow.ChangedStep({ index }))
    .children(label)

const boxClass =
  'grid min-w-0 gap-3 rounded-xl bg-background p-4 shadow-[0_0_0_1px_var(--border)]'
const captionClass =
  'text-[11.5px] font-semibold tracking-[0.08em] text-muted-foreground uppercase'

const artifact = (
  h: Html.H<Selection>,
  id: string,
  title: string,
  source: string,
  language = 'plaintext',
) =>
  CodeBlock(h, {
    id,
    language,
    title,
    width: '100%',
    maxHeight: 320,
    props: { code: source.trim() },
  })

const byReceiptSection = [
  ...receipt.artifacts.filter(row => !/^crease\/(lib-|setup)/u.test(row.id)),
  ...receipt.artifacts.filter(row => /^crease\/(lib-|setup)/u.test(row.id)),
]
const ReceiptExplorer = selectedPanel(
  'TutorialReceiptExplorer',
  'Installed artifacts',
  byReceiptSection.map(row => row.id.replace(/^crease\/(lib-)?/u, '')),
  (h, index) => {
    const chosen = byReceiptSection[index]
    if (chosen === undefined) return null
    return h.div.class(boxClass, 'text-sm').children(
      h.h3.class('font-mono font-semibold').children(chosen.id),
      h.ul.class('grid gap-1').children(
        chosen.files.map(file =>
          h.li
            .key(file.path)
            .class('flex flex-wrap items-baseline gap-2')
            .children(
              h.code.children(file.path),
              h.span
                .class('text-xs text-muted-foreground')
                .children('role ', file.role),
              h.span
                .class('rounded bg-muted px-1.5 text-xs')
                .children(file.raw ? 'may draw raw HTML' : 'no raw HTML'),
            ),
        ),
      ),
      chosen.exports.length === 0
        ? h.p.class('text-muted-foreground').children('No render exports.')
        : h.ul
            .class('grid gap-1 font-mono text-xs')
            .children(
              chosen.exports
                .slice(0, 8)
                .map(entry =>
                  h.li
                    .key(entry.name)
                    .class('flex flex-wrap gap-2')
                    .children(
                      entry.name,
                      h.span
                        .class('text-muted-foreground')
                        .children(entry.contract),
                      h.span
                        .class('text-muted-foreground')
                        .children(entry.visibility),
                    ),
                ),
            ),
      chosen.exports.length > 8
        ? h.p
            .class('text-xs text-muted-foreground')
            .children(
              '… and ',
              String(chosen.exports.length - 8),
              ' more exports.',
            )
        : undefined,
    )
  },
)

const LintModes = selectedPanel(
  'TutorialLintModes',
  'Lint preset',
  ["preset: 'migration'", "preset: 'strict'"],
  (h, index) =>
    artifact(
      h,
      'tutorial-lint-mode-' + String(index),
      'npx eslint src',
      index === 0 ? lintMigration : lintStrict,
    ),
)

const DecisionExplorer = selectedPanel(
  'TutorialDecisions',
  'Decisions',
  DECISIONS.map(decision => decision.id),
  (h, index) => {
    const chosen = DECISIONS[index]
    if (chosen === undefined) return null
    const panel = (tag: string, enforced: string) =>
      h.div
        .class('grid gap-2 rounded-lg bg-muted/40 p-3')
        .children(
          h.p.class(captionClass).children('Enforced by, at ', tag),
          h.span
            .class(
              'w-fit rounded-full px-2 py-0.5 text-xs font-semibold',
              isPlanned(enforced)
                ? 'bg-amber-100 text-amber-900'
                : 'bg-emerald-100 text-emerald-900',
            )
            .children(isPlanned(enforced) ? 'Planned' : 'Enforced'),
          h.p.class('text-sm').children(enforced.replaceAll('`', '')),
        )
    return h.div
      .class(boxClass)
      .children(
        h.p
          .class('text-xs text-muted-foreground')
          .children(
            String(enforcedCount(decision => decision.enforcedAt03)),
            ' of ',
            String(DECISIONS.length),
            ' enforced at chapter-03 · ',
            String(enforcedCount(decision => decision.enforcedAt07)),
            ' of ',
            String(DECISIONS.length),
            ' enforced at chapter-07',
          ),
        h.p.class(captionClass).children('Principle: ', chosen.principle),
        h.p
          .class('text-[15.5px]')
          .children(chosen.id, '. ', chosen.text.replaceAll('`', '')),
        h.div
          .class('grid gap-3 sm:grid-cols-2')
          .children(
            panel('chapter-03', chosen.enforcedAt03),
            panel('chapter-07', chosen.enforcedAt07),
          ),
      )
  },
)

const numericNames = [
  'default',
  'sm',
  'lg',
  'xs',
  'icon',
  'icon-sm',
  'icon-lg',
  'icon-xs',
] as const
const buttonVariants = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'link',
] as const
const VariantGrid = selectedPanel(
  'TutorialButtonVariants',
  'Button variants',
  ['CreaseUI Button: 48', 'Crease Tasks: 4'],
  (h, index) =>
    h.div.class('grid gap-3').children(
      (index === 0 ? buttonVariants : buttonVariants.slice(0, 2)).map(variant =>
        h.div
          .key(variant)
          .class(
            'flex flex-wrap items-center gap-2 rounded-lg border border-border p-2',
          )
          .children(
            h.code
              .class('min-w-20 text-xs text-muted-foreground')
              .children(variant),
            (index === 0
              ? numericNames
              : numericNames.filter(size => size === 'sm' || size === 'icon-sm')
            ).map(size =>
              Button(h, {
                variant,
                size,
                element: h.button.attr('aria-label', variant + ' ' + size),
              }).children(
                size.startsWith('icon')
                  ? '+'
                  : variant === 'default'
                    ? 'Save'
                    : 'Add',
              ),
            ),
          ),
      ),
    ),
)

const OverrideWall = selectedPanel(
  'TutorialOverrideWall',
  'Group overrides',
  ['By file', 'By component and class'],
  (h, index) =>
    h.ul.class(boxClass, 'text-sm').children(
      index === 0
        ? overrides.map(entry =>
            h.li
              .key(entry.file + ':' + String(entry.line))
              .class('grid gap-1 border-b border-border pb-2')
              .children(
                h.div
                  .class('flex flex-wrap gap-2')
                  .children(
                    h.strong.children(entry.view),
                    h.code
                      .class('text-xs text-muted-foreground')
                      .children(entry.file + ':' + String(entry.line)),
                  ),
                h.code.children(
                  entry.component,
                  ' · ',
                  entry.classes.join(' '),
                ),
              ),
          )
        : byClass.map(entry =>
            h.li
              .key(entry.component + ':' + entry.className)
              .class(
                'flex flex-wrap justify-between gap-2 border-b border-border pb-2',
              )
              .children(
                h.code.children(entry.component, ' · ', entry.className),
                h.span
                  .class('text-xs text-muted-foreground')
                  .children(entry.views.join(', ')),
              ),
          ),
    ),
)

const OwnerAnswers = UiSchema.TaggedEnum({
  Chosen: { id: Schema.String, owner: Schema.String },
  Reset: {},
})
const OverrideQuiz = Html.component({
  name: 'TutorialOverrideQuiz',
  model: Schema.Record(Schema.String, Schema.String),
  message: OwnerAnswers,
}).make({
  init: () => ({}),
  update: {
    Chosen: ($, { id, owner }) => ({ ...$.model, [id]: owner }),
    Reset: () => ({}),
  },
  view: (h, model) =>
    h.div.class('grid gap-3').children(
      SORT_ITEMS.map(item =>
        h.div
          .key(item.id)
          .class(boxClass, 'text-sm')
          .children(
            h.h3
              .class('font-medium')
              .children(
                h.code.children(item.classes),
                ' on ',
                h.code.children(item.on),
              ),
            h.p.class('text-xs text-muted-foreground').children(item.where),
            h.div
              .class('flex flex-wrap gap-2')
              .attrs({
                role: 'group',
                'aria-label': 'Who owns ' + item.classes + '?',
              })
              .children(
                Object.entries(OWNER_LABEL).map(([owner, label]) =>
                  h.button
                    .key(owner)
                    .class(
                      'rounded-md border border-border px-2 py-1 text-xs',
                      model[item.id] === owner
                        ? 'bg-foreground text-background'
                        : 'bg-background',
                    )
                    .attrs({
                      type: 'button',
                      'aria-pressed':
                        model[item.id] === owner ? 'true' : 'false',
                    })
                    .on('click', OwnerAnswers.Chosen({ id: item.id, owner }))
                    .children(label),
                ),
              ),
            model[item.id] === undefined
              ? undefined
              : h.p
                  .attr('role', 'status')
                  .children(
                    model[item.id] === item.answer
                      ? 'Correct. '
                      : OWNER_LABEL[item.answer] + '. ',
                    item.why.replaceAll('`', ''),
                  ),
          ),
      ),
      Object.keys(model).length === 0
        ? undefined
        : Button(h, {
            variant: 'outline',
            onPress: OwnerAnswers.Reset(),
            className: 'w-fit',
          }).children('Reset answers'),
    ),
})

const WidthChoice = UiSchema.TaggedEnum({
  Switched: { compact: Schema.Boolean },
  Resized: { width: Schema.Int },
})
const RowWidth = Html.component({
  name: 'TutorialRowWidth',
  model: Schema.Struct({ compact: Schema.Boolean, width: Schema.Int }),
  message: WidthChoice,
}).make({
  init: () => ({ compact: false, width: 520 }),
  update: {
    Switched: ($, { compact }) => $.evolve({ compact }),
    Resized: ($, { width }) => $.evolve({ width }),
  },
  view: (h, model) =>
    h.div.class(boxClass).children(
      h.div
        .class('flex flex-wrap items-center gap-2')
        .attrs({ role: 'group', 'aria-label': 'Chapter' })
        .children(
          [false, true].map(compact =>
            Button(h, {
              size: 'sm',
              variant: model.compact === compact ? 'default' : 'outline',
              element: h.button.attr(
                'aria-pressed',
                model.compact === compact ? 'true' : 'false',
              ),
              onPress: WidthChoice.Switched({ compact }),
            }).children(compact ? 'Chapter 5' : 'Chapter 4'),
          ),
        ),
      h.label.class('grid gap-1 text-sm').children(
        'Column width · ',
        String(model.width),
        ' px',
        h.input
          .class('w-full accent-primary')
          .attrs({
            type: 'range',
            min: '280',
            max: '720',
            value: String(model.width),
          })
          .on('input', ({ value }) =>
            WidthChoice.Resized({ width: Number(value) }),
          ),
      ),
      h.div
        .class('max-w-full rounded-lg border border-border')
        .style({ width: model.width + 'px' })
        .children(
          ['All issues', 'My issues', 'Search'].map(label =>
            h.div
              .key(label)
              .class('grid gap-1 border-b border-border px-3 py-2 text-sm')
              .children(
                h.span.class('text-xs text-muted-foreground').children(label),
                h.span
                  .class(
                    model.compact || label === 'All issues'
                      ? 'truncate'
                      : undefined,
                  )
                  .children(
                    'Very long issue titles wrap the row and push the assignee out of view on narrow windows',
                  ),
              ),
          ),
        ),
    ),
})

const BoundaryMap = selectedPanel(
  'TutorialBoundaryMap',
  'Layers',
  [
    'entry',
    'features',
    'enforcement',
    'theme',
    'components',
    'implementations',
  ].map(id => LAYERS.find(layer => layer.id === id)?.name ?? id),
  (h, index) => {
    const layer = LAYERS.find(
      entry =>
        entry.id ===
        [
          'entry',
          'features',
          'enforcement',
          'theme',
          'components',
          'implementations',
        ][index],
    )
    return layer === undefined
      ? null
      : h.div
          .class(boxClass, 'text-sm')
          .children(
            h.h3.class('font-semibold').children(layer.name),
            h.code.children(layer.files),
            h.p.children(layer.uses.replaceAll('`', '')),
            h.p
              .class('text-muted-foreground')
              .children('Enforced by ', layer.enforcedBy.replaceAll('`', '')),
          )
  },
)
const placementComponents = [
  ...new Set(PLACEMENT.map(result => result.component)),
]
const placementClasses = [...new Set(PLACEMENT.map(result => result.className))]
const Placement = Html.component({
  name: 'TutorialPlacementMatrix',
  model: Schema.Int,
  message: Selected,
}).make({
  init: () => 0,
  update: {
    Picked: ($, { index }) =>
      PLACEMENT[index] === undefined ? $.model : index,
  },
  view: (h, selected) => {
    const result = PLACEMENT[selected]
    return h.div.class('grid gap-3').children(
      h.div.class('overflow-auto').children(
        h.table.class('w-full text-center text-xs').children(
          h.thead.children(
            h.tr.children(
              h.th.class('text-start').children('Utility'),
              placementComponents.map(name => h.th.key(name).children(name)),
            ),
          ),
          h.tbody.children(
            placementClasses.map(className =>
              h.tr
                .key(className)
                .class('border-b border-border')
                .children(
                  h.th
                    .class('p-1 text-start font-mono font-normal')
                    .children(className),
                  placementComponents.map(component => {
                    const index = PLACEMENT.findIndex(
                      row =>
                        row.className === className &&
                        row.component === component,
                    )
                    const cell = PLACEMENT[index]
                    return h.td
                      .key(component)
                      .class('p-0.5')
                      .children(
                        cell === undefined
                          ? undefined
                          : h.button
                              .class(
                                'size-7 rounded-md border border-border',
                                selected === index
                                  ? 'ring-2 ring-ring'
                                  : undefined,
                                cell.allowed
                                  ? 'text-emerald-700'
                                  : 'text-destructive',
                              )
                              .attrs({
                                type: 'button',
                                'aria-pressed':
                                  selected === index ? 'true' : 'false',
                                'aria-label':
                                  className +
                                  ' on ' +
                                  component +
                                  ': ' +
                                  (cell.allowed ? 'allowed' : 'rejected'),
                              })
                              .on('click', Selected.Picked({ index }))
                              .children(cell.allowed ? '✓' : '×'),
                      )
                  }),
                ),
            ),
          ),
        ),
      ),
      result === undefined
        ? undefined
        : h.div
            .class(boxClass, 'text-sm')
            .children(
              h.code.children(result.className, ' on ', result.component),
              h.p
                .attr('role', 'status')
                .children(result.allowed ? 'Allowed.' : result.message),
            ),
    )
  },
})

const Anatomy = selectedPanel(
  'TutorialIssueAnatomy',
  'Issue row parts',
  PARTS.map((part, index) => String(index + 1) + '. ' + part.label),
  (h, index) => {
    const part = PARTS[index]
    if (part === undefined) return null
    return h.div.class(boxClass).children(
      h.div
        .class(
          'flex min-w-0 flex-wrap items-center gap-2 rounded-md border border-border p-2 text-xs sm:flex-nowrap',
        )
        .children(
          [
            'Urgent',
            'CRE-142',
            'In Review',
            'Keyboard focus is lost after changing an issue status',
            'Bug',
            'Oct 26',
            'AM',
          ].map((value, partIndex) =>
            h.span
              .key(value)
              .class(
                partIndex === 3
                  ? 'min-w-0 flex-1 truncate font-medium'
                  : 'shrink-0',
                index === partIndex
                  ? 'rounded-sm ring-2 ring-primary ring-offset-2'
                  : undefined,
              )
              .children(value),
          ),
        ),
      h.p.class('text-sm').children(part.rule),
    )
  },
)
const RowsBeforeAfter = selectedPanel(
  'TutorialRowsBeforeAfter',
  'Chapter',
  ['Chapter 6', 'Chapter 7'],
  (h, index) =>
    h.div.class('grid gap-3').children(
      ['All issues', 'My issues', 'Search'].map((name, row) =>
        h.div
          .key(name)
          .class('grid gap-1')
          .children(
            h.p.class('text-xs font-semibold').children(name),
            h.div
              .class(
                'flex min-w-0 items-center gap-2 rounded-md border border-border text-xs',
                index === 1
                  ? 'px-2.5 py-2'
                  : row === 0
                    ? 'px-3 py-2'
                    : row === 1
                      ? 'flex-wrap px-2 py-1.5'
                      : 'px-2.5 py-1.5',
              )
              .children(
                h.span
                  .class('shrink-0 text-destructive')
                  .children(Icon(h, { name: 'triangle-alert', size: 'xs' })),
                h.code
                  .class('shrink-0 text-muted-foreground')
                  .children('CRE-142'),
                h.span
                  .class('shrink-0 text-amber-700')
                  .children(Icon(h, { name: 'clock', size: 'xs' })),
                h.span
                  .class(
                    index === 0 && row === 1
                      ? 'min-w-0 flex-1'
                      : 'min-w-0 flex-1 truncate',
                  )
                  .children(
                    'Keyboard focus is lost after changing an issue status',
                  ),
                Badge<Selection>(h, { variant: 'outline', children: ['Bug'] }),
                h.span
                  .class('hidden shrink-0 text-muted-foreground sm:inline')
                  .children('Oct 26'),
                h.span
                  .class(
                    'shrink-0 rounded-full bg-muted px-1 py-0.5 font-semibold',
                  )
                  .children('AM'),
              ),
          ),
      ),
    ),
)

const LabelComparison = selectedPanel(
  'TutorialLabelComparison',
  'Chapter',
  ["crease's outline badge", "The product's label look"],
  (h, index) =>
    h.div
      .class(
        'flex min-w-0 items-center gap-2 rounded-md border border-border p-2 text-xs',
      )
      .children(
        h.code.class('shrink-0 text-muted-foreground').children('CRE-136'),
        h.span
          .class('min-w-0 flex-1 truncate')
          .children(
            'Very long issue titles wrap the row and push the assignee out of view on narrow windows',
          ),
        ['Bug', 'Design'].map(label =>
          Badge<Selection>(h, {
            variant: index === 0 ? 'outline' : 'secondary',
            children: [label],
            className:
              index === 0
                ? 'shrink-0'
                : 'shrink-0 rounded-md border-transparent bg-muted font-medium',
          }),
        ),
        h.span
          .class('hidden shrink-0 text-muted-foreground sm:inline')
          .children('Oct 24'),
        h.span
          .class('shrink-0 rounded-full bg-muted px-1 py-0.5 font-semibold')
          .children('SR'),
      ),
)
const Vocabulary = selectedPanel(
  'TutorialPatternVocabulary',
  'Requests',
  REQUESTS.map(request => '“' + request.text + '”'),
  (h, index) => {
    const request = REQUESTS[index]
    if (request === undefined) return null
    return h.div
      .class(boxClass)
      .children(
        h.p
          .class(captionClass)
          .children(request.fits ? 'Fits the system' : 'Needs a decision'),
        h.p.class('text-sm').children(request.answer),
        request.sketch === undefined
          ? undefined
          : artifact(
              h,
              'tutorial-pattern-' + String(index),
              'Original pattern sketch',
              request.sketch,
              'typescript',
            ),
      )
  },
)

const ComparisonMessage = UiSchema.TaggedEnum({
  ChangedSample: { index: Schema.Int },
  ChangedMode: { index: Schema.Int },
})
type ComparisonMessage = typeof ComparisonMessage.Type
const compareOptions = (
  h: Html.H<ComparisonMessage>,
  label: string,
  values: readonly string[],
  active: number,
  choose: (index: number) => ComparisonMessage,
) =>
  h.div
    .class('flex flex-wrap gap-1.5')
    .attrs({ role: 'group', 'aria-label': label })
    .children(
      values.map((value, index) =>
        h.button
          .key(String(index))
          .class(
            'rounded-md px-2.5 py-1 text-[13px] font-medium',
            index === active
              ? 'bg-foreground text-background'
              : 'bg-background ring-1 ring-border',
          )
          .attrs({
            type: 'button',
            'aria-pressed': index === active ? 'true' : 'false',
          })
          .on('click', choose(index))
          .children(value),
      ),
    )

const RegressionChecks = Html.component({
  name: 'TutorialRegressionChecks',
  model: Schema.Struct({ sample: Schema.Int, mode: Schema.Int }),
  message: ComparisonMessage,
}).make({
  init: () => ({ sample: 0, mode: 0 }),
  update: {
    ChangedSample: ($, { index }) => $.evolve({ sample: index }),
    ChangedMode: ($, { index }) => $.evolve({ mode: index }),
  },
  view: (h, model) => {
    const result =
      model.sample === 0 && model.mode === 0
        ? firstRegressions[0]
        : regressions[model.sample]
    if (result === undefined) return h.div
    return h.div.class('grid gap-4').children(
      compareOptions(
        h,
        'Regressions',
        regressions.map(entry => entry.title),
        model.sample,
        index => ComparisonMessage.ChangedSample({ index }),
      ),
      h.div.class(boxClass).children(
        model.sample === 0
          ? compareOptions(
              h,
              'Run',
              ['Before the component check', 'With it'],
              model.mode,
              index => ComparisonMessage.ChangedMode({ index }),
            )
          : undefined,
        h.code.class('text-xs text-muted-foreground').children(result.file),
        h.pre
          .class('overflow-x-auto rounded bg-muted/70 p-2 text-xs')
          .children('- ', result.from, '\n+ ', result.to),
        h.ul.class('grid gap-2 text-sm').children(
          Object.entries(result.caught).map(([check, outcome]) =>
            h.li
              .key(check)
              .class('grid gap-1 border-b border-border pb-2')
              .children(
                h.strong.children(
                  check,
                  outcome === null ? ' · passes' : ' · catches',
                ),
                outcome === null
                  ? undefined
                  : h.code
                      .class('break-words text-[11px] text-muted-foreground')
                      .children(outcome),
              ),
          ),
        ),
      ),
    )
  },
})

const layerNames: Readonly<Record<string, string>> = {
  'text-lg': 'A large text size',
  'badge-secondary': 'A filled badge',
  'button-rounded': 'A rounded button',
  'raw-div': 'A raw div in a view',
  'own-row': 'An item in a view',
  'heading-2': 'A level-2 heading',
  'text-xsm': 'The row’s metadata text',
}
const PolicyLayers = selectedPanel(
  'TutorialPolicyLayers',
  'Calls',
  layerResults.map(result => layerNames[result.id] ?? result.id),
  (h, index) => {
    const result = layerResults[index]
    if (result === undefined) return null
    const diagnostic = result.messages[0]
    const blocking =
      diagnostic === undefined
        ? undefined
        : diagnostic.rule === 'no-restricted-imports'
          ? 'Product rules'
          : /variant \(allowed:/u.test(diagnostic.message)
            ? 'Allowed values'
            : 'crease’s strict rules'
    return h.div.class(boxClass).children(
      h.pre
        .class('overflow-x-auto rounded-md bg-muted p-2 text-xs')
        .children(result.call),
      ['crease’s strict rules', 'Allowed values', 'Product rules'].map(label =>
        h.div
          .key(label)
          .class(
            'rounded-md border border-border px-3 py-2 text-sm',
            label === blocking ? 'bg-destructive/10' : 'bg-background',
          )
          .children(
            h.strong.children(label),
            label === blocking
              ? h.p.class('mt-1 break-words').children(diagnostic?.message)
              : undefined,
          ),
      ),
      h.p
        .class('text-sm text-muted-foreground')
        .children(
          blocking === undefined
            ? 'No layer says no.'
            : 'The diagnostic identifies the layer that rejected the call.',
        ),
    )
  },
)

const caseHeader = "import { button } from '@/ui/button'\n"
const lintCases = [
  ...ruleFixtures.matchAll(
    /name: (['"`])((?:(?!\1).|\\\1)*)\1,\s*code: (`[^`]*`|"[^"]*")/gu,
  ),
].flatMap(match =>
  match[2] === undefined || match[3] === undefined
    ? []
    : [
        {
          name: match[2].replaceAll("\\'", "'"),
          code: match[3]
            .slice(1, -1)
            .replaceAll('${header}', caseHeader)
            .replaceAll('\\n', '\n')
            .replaceAll("\\'", "'"),
          flags: (match.index ?? 0) > ruleFixtures.indexOf('invalid: ['),
        },
      ],
)
const LintRuleResults = Html.component({
  name: 'TutorialLintRuleResults',
  model: Schema.Struct({ sample: Schema.Int, mode: Schema.Int }),
  message: ComparisonMessage,
}).make({
  init: () => ({ sample: 0, mode: 0 }),
  update: {
    ChangedSample: ($, { index }) => $.evolve({ sample: index }),
    ChangedMode: ($, { index }) => $.evolve({ mode: index }),
  },
  view: (h, model) => {
    const chosen = lintCases[model.sample]
    if (chosen === undefined) return h.div
    const output = model.mode === 0 ? ruleTests : ruleBroken
    const pass = (name: string) =>
      output
        .split('\n')
        .find(line => line.includes(name))
        ?.trim()
        .startsWith('✓') === true
    return h.div.class('grid gap-4').children(
      compareOptions(
        h,
        'Rule',
        ['The rule', 'The rule with its report removed'],
        model.mode,
        index => ComparisonMessage.ChangedMode({ index }),
      ),
      compareOptions(
        h,
        'Test cases',
        lintCases.map(
          item =>
            (pass(item.name) ? '✓ ' : '✕ ') +
            (item.flags ? 'Must flag: ' : 'Must pass: ') +
            item.name,
        ),
        model.sample,
        index => ComparisonMessage.ChangedSample({ index }),
      ),
      h.div.class(boxClass).children(
        h.pre
          .class('overflow-auto rounded bg-muted p-3 text-xs')
          .children(chosen.code),
        h.p
          .attr('role', 'status')
          .class('text-sm')
          .children(pass(chosen.name) ? 'The test passes.' : 'The test fails.'),
      ),
      CodeBlock(h, {
        id: 'tutorial-rule-results',
        title: 'npx vitest run test/rules --reporter=verbose',
        width: '100%',
        maxHeight: 260,
        props: { code: output.trim() },
      }),
    )
  },
})

const agentDiffs = [agentADiff, agentBDiff, agentCDiff]
const AgentComparison = selectedPanel(
  'TutorialAgentComparison',
  'Agent',
  ['Agent A', 'Agent B', 'Agent C'],
  (h, index) => {
    const diff = agentDiffs[index]
    if (diff === undefined) return null
    const files = [
      'src/features/views.ts',
      'src/model.ts',
      'test/views.test.ts',
      'test/update.test.ts',
    ]
    return artifact(
      h,
      'tutorial-agent-diff-' + String(index),
      'The change of agent ' + String.fromCharCode(65 + index),
      diff
        .split(/(?=^diff --git )/mu)
        .filter(part =>
          files.some(file => part.startsWith('diff --git a/' + file + ' ')),
        )
        .join(''),
      'diff',
    )
  },
)

const process = [
  [
    'Feature agent',
    'Gets the board-view ticket. There is no board in the patterns list.',
    'A ticket the vocabulary cannot answer',
  ],
  [
    'Feature agent',
    'Builds IssueBoard and IssueCard, edits D3 and records the proposed change.',
    'A proposal',
  ],
  [
    'Design-system owner',
    'Reviews the proposal against the existing decisions and screen.',
    'Review notes R1–R4',
  ],
  [
    'Design-system owner',
    'Writes a task with the decision, allowed files and checks.',
    'The review brief',
  ],
  [
    'System-change agent',
    'Resolves the notes, restores D3, adds D12 and checks the old column width fails.',
    'A reviewable change',
  ],
  [
    'Design-system owner',
    'Runs every check, updates verification and adopts the change.',
    'chapter-13',
  ],
] as const
const ReviewProcess = selectedPanel(
  'TutorialReviewProcess',
  'Review steps',
  process.map(([who], index) => String(index + 1) + '. ' + who),
  (h, index) => {
    const step = process[index]
    return step === undefined
      ? null
      : h.div
          .class(boxClass, 'text-sm')
          .children(
            h.p.children(step[1]),
            h.p.class('text-muted-foreground').children('Produces: ', step[2]),
          )
  },
)

const commitDiffs = [deprecatedDiff, migratedDiff, removedDiff]
const CommitSteps = selectedPanel(
  'TutorialCommitSteps',
  'Changes',
  [
    'Step 1 · 28ab20e Add and deprecate',
    'Step 2 · 4891224 Migrate every caller',
    'Step 3 · 441c64f Remove',
  ],
  (h, index) => {
    const source = commitDiffs[index]
    return source === undefined
      ? null
      : h.div
          .class(boxClass, 'text-sm')
          .children(
            h.p.children(
              [
                'Add display and actions. Keep deprecated controls and allow the four existing warnings.',
                'Move every caller to the new props. The warning count returns to zero.',
                'Remove controls, its fallback and the deprecation rule.',
              ][index],
            ),
            artifact(
              h,
              'tutorial-commit-diff-' + String(index),
              'Chapter 14 · step ' + String(index + 1),
              source,
              'diff',
            ),
          )
  },
)
export const renderTutorialFigure = (
  h: Html.H<DocsMessage>,
  chapter: string,
  index: number,
): View.Input<DocsMessage> => {
  const key = 'tutorial-' + chapter + '-' + String(index)
  switch (key) {
    case 'tutorial-01-2':
      return Layers(h, { key })
    case 'tutorial-01-4':
      return RendererComparison(h, { key })
    case 'tutorial-01-5':
      return FinishedApp(h, { key })
    case 'tutorial-02-2':
      return ReceiptExplorer(h, { key })
    case 'tutorial-02-5':
      return ThreeViews(h, { key })
    case 'tutorial-02-6':
      return LintModes(h, { key })
    case 'tutorial-03-3':
      return DecisionExplorer(h, { key })
    case 'tutorial-04-1':
      return ThemeComparison(h, { key })
    case 'tutorial-04-3':
      return SurfaceContrast(h, { key })
    case 'tutorial-05-2':
      return OverrideWall(h, { key })
    case 'tutorial-05-3':
      return OverrideQuiz(h, { key })
    case 'tutorial-05-5':
      return RowWidth(h, { key })
    case 'tutorial-05-6':
      return VariantGrid(h, { key })
    case 'tutorial-06-1':
      return BoundaryMap(h, { key })
    case 'tutorial-06-3':
      return Placement(h, { key })
    case 'tutorial-07-1':
      return RowsBeforeAfter(h, { key })
    case 'tutorial-07-3':
      return Anatomy(h, { key })
    case 'tutorial-07-14':
      return Vocabulary(h, { key })
    case 'tutorial-08-1':
      return TutorialStepper(h, { key })
    case 'tutorial-09-6':
      return RegressionChecks(h, { key })
    case 'tutorial-10-1':
      return PolicyLayers(h, { key })
    case 'tutorial-10-3':
      return LabelComparison(h, { key })
    case 'tutorial-11-3':
      return LintRuleResults(h, { key })
    case 'tutorial-12-4':
      return AgentComparison(h, { key })
    case 'tutorial-13-1':
      return ReviewProcess(h, { key })
    case 'tutorial-13-2':
      return BoardComparison(h, { key })
    case 'tutorial-14-1':
      return BarComparison(h, { key })
    case 'tutorial-14-2':
      return CommitSteps(h, { key })
    case 'tutorial-15-5':
      return SidebarComparison(h, { key })
    default:
      return undefined
  }
}
