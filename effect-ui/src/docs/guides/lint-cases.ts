import {
  LINT_CASES,
  type LintCase,
  type LintDocsRenderer,
} from '../../../../src/docs/lint/cases'
import { LINT_CLI_CASES } from '../../../../src/docs/lint/cli-cases'

const header = "import type { Html } from '@effect/ui/html'\n"
const buttonText = (label: string, props?: string) =>
  `Button(h${props === undefined ? '' : `, ${props}`}).children(${JSON.stringify(label)})`

const fromUi = (renderer: LintDocsRenderer, imports: readonly string[]) =>
  renderer === 'tailwind'
    ? imports
        .map(name => {
          const file =
            name === 'VStack' || name === 'HStack'
              ? 'stack'
              : name.toLowerCase()
          return `import { ${name} } from '@/ui/effect/ui/${file}'`
        })
        .join('\n')
    : `import { ${imports.join(', ')} } from '@/ui/effect/${renderer}'`

const view = (
  renderer: LintDocsRenderer,
  body: string,
  imports: readonly string[] = [],
  params = '',
) => `${header}${imports.length === 0 ? '' : fromUi(renderer, imports) + '\n'}
export const view = <Msg>(h: Html.H<Msg>${params}) =>
  ${body}
`

const styleSource = (
  factory: 'pleat' | 'stylex',
  name: string,
  styles: string,
) =>
  factory === 'pleat'
    ? `import { Style } from '@pleat/core'

export const ${name} = Style.make(${styles})
`
    : `import * as stylex from '@stylexjs/stylex'

export const styles = stylex.create({ ${name}: ${styles} })
`

const text = (content: string) =>
  `Text(h, { children: [${JSON.stringify(content)}] })`
const link = (children: string) =>
  `Link(h, { href: '/docs/getting-started', children: [${children}] })`
const tone = (className: string) =>
  `h.div.class('${className}').children('Payment failed')`
const wrapper = (className: string, children: string) =>
  `h.div.class('${className}').children(${children})`
const title = 'Manage your plan.'
const billing = `VStack(h, { gap: 2, children: [
    Heading(h, { level: 2, children: ['Billing'] }),
    ${text(title)},
  ] })`

export const effectLintCase = (
  item: LintCase,
  renderer: LintDocsRenderer,
): LintCase => {
  const v = (body: string, imports: readonly string[] = [], params = '') =>
    view(renderer, body, imports, params)
  const b = (label: string, props?: string) =>
    v(buttonText(label, props), ['Button'])
  const div = (className: string, content = 'Nav items') =>
    v(wrapper(className, JSON.stringify(content)))
  const pair = (
    bad: string,
    good: string,
    options: Pick<
      Partial<LintCase>,
      'description' | 'file' | 'title' | 'expect'
    > = {},
  ) => ({ ...item, bad, good, ...options })

  switch (item.rule) {
    case 'no-raw-controls':
      return pair(v("h.button.children('Save changes')"), b('Save changes'))
    case 'no-raw-composition':
      return pair(
        v(`h.div.children(h.h2.children('Billing'), h.p.children('${title}'))`),
        v(billing, ['VStack', 'Heading', 'Text']),
      )
    case 'no-unapproved-renderer':
      return pair(
        `import { Button } from '@effect/ui-kit'
${header}
export const view = <Msg>(h: Html.H<Msg>) =>
  Button(h).children('Delete')
`,
        b('Delete', "{ variant: 'outline' }"),
        {
          title: 'Calling a headless kit component directly',
          description:
            'The kit Button supplies press and disabled behavior. The installed Button wraps it with Crease variants, sizing, focus styles and theme tokens.',
          expect: 'unstyled headless view',
        },
      )
    case 'no-application-styles':
      return pair(
        v(
          "h.button.style({ color: 'red', padding: '13px' }).children('Continue')",
        ),
        b('Continue', "{ variant: 'outline' }"),
        { expect: 'authors appearance directly' },
      )
    case 'component-contract':
      return item.id === 'unknown-variant'
        ? pair(
            b('Upgrade', "{ variant: 'shiny' }"),
            b('Upgrade', "{ variant: 'outline' }"),
          )
        : pair(
            b('Continue', "{ className: 'p-6' }"),
            v(
              `VStack(h, { padding: 6, children: [${buttonText('Continue')}] })`,
              ['VStack', 'Button'],
            ),
            {
              description:
                'Padding in a Button class override changes its internal geometry. Use the composition primitive to add spacing around the Button.',
              expect: 'appearance override',
            },
          )
    case 'no-unverifiable-ui':
      return pair(
        v(
          buttonText('Save', '{ ...props }'),
          ['Button'],
          ', props: Record<string, unknown>',
        ),
        v(
          buttonText('Save', "{ variant: primary ? 'default' : 'outline' }"),
          ['Button'],
          ', primary: boolean',
        ),
      )
    case 'form-association': {
      const render = (form: string) =>
        v(
          `h.div.children(
    Form(h, {
      element: h.form.attr('id', 'invite-member-form'),
      children: [h.input.attrs({ type: 'email', name: 'email', required: '', 'aria-label': 'Email address' })],
    }),
    Button(h, { type: 'submit' }).attr('form', '${form}').children('Send invite'),
  )`,
          ['Form', 'Button'],
        )
      return pair(render('invite-form'), render('invite-member-form'))
    }
    case 'no-native-glyphs':
      return item.id.startsWith('arrow-')
        ? pair(
            v(link("'Continue to installation →'"), ['Link']),
            v(
              link(
                "'Continue to installation', Icon(h, { name: 'arrow-right', size: 'sm' })",
              ),
              ['Link', 'Icon'],
            ),
          )
        : pair(
            b('🚀 Deploy now'),
            v(
              "Button(h).children(Icon(h, { name: 'rocket', size: 'sm' }), 'Deploy now')",
              ['Button', 'Icon'],
            ),
          )
    case 'no-component-restyle':
      return pair(
        b('Cancel plan', "{ className: 'bg-red-500 text-white' }"),
        b('Cancel plan', "{ variant: 'destructive' }"),
      )
    case 'require-static-class':
      return pair(
        v(
          buttonText('Cancel plan', '{ className: spacing(compact) }'),
          ['Button'],
          ', compact: boolean',
        ).replace(
          'export const view',
          "const spacing = (compact: boolean) => compact ? 'mt-2' : 'mt-6'\n\nexport const view",
        ),
        v(
          buttonText(
            'Cancel plan',
            "{ variant: danger ? 'destructive' : 'default' }",
          ),
          ['Button'],
          ', danger: boolean',
        ),
      )
    case 'no-foldkit-inline-style':
      return pair(
        v(
          "h.div.style({ color: '#b91c1c', padding: '12px' }).children('Payment failed')",
        ),
        v("h.div.class('p-3 text-destructive').children('Payment failed')"),
        {
          description:
            'The fluent .style() call writes inline CSS and can bypass the renderer’s extracted theme and style checks.',
        },
      )
    case 'stylex-component-contract':
      return pair(
        b('Continue', "{ className: 'w-full' }"),
        v(
          `VStack(h, { align: 'stretch', children: [${buttonText('Continue')}] })`,
          ['VStack', 'Button'],
        ),
        {
          description:
            'A class on the Button couples it to unrelated styling. Let the parent stack own placement and stretch its children.',
        },
      )
    case 'no-stylex-escape':
      return pair(
        `import * as stylex from '@stylexjs/stylex'
${header}
const styles = stylex.create({ label: { color: 'red' } })

export const view = <Msg>(h: Html.H<Msg>) =>
  h.span.class(stylex.props(styles.label).className).children('Revenue')
`,
        v(text('Revenue'), ['Text']),
      )
    case 'prefer-composition-primitives':
      return pair(v("h.div.children('Revenue')"), v(text('Revenue'), ['Text']))
    case 'pleat-prop-limits':
      return pair(
        styleSource('pleat', 'notice', "{ color: '#b91c1c' }"),
        styleSource('pleat', 'notice', '{ color: tokens.destructive }').replace(
          "from '@pleat/core'\n",
          "from '@pleat/core'\nimport { tokens } from './tokens'\n",
        ),
      )
    case 'no-raw-colors':
      return pair(v(tone('text-red-700')), v(tone('text-destructive')))
    case 'no-arbitrary-values':
      return pair(div('w-[45px]', '!'), div('size-9', '!'))
    case 'defensive-prefer-overflow-auto':
      return pair(
        div('overflow-y-scroll max-h-60'),
        div('overflow-y-auto max-h-60'),
      )
    case 'defensive-no-space-between-wrap': {
      const contents = "h.span.children('Status'), h.span.children('Actions')"
      return pair(
        v(wrapper('flex flex-wrap justify-between', contents)),
        v(wrapper('flex flex-wrap gap-4', contents)),
      )
    }
    case 'defensive-auto-fill-not-fit':
      return pair(
        styleSource(
          'pleat',
          'gallery',
          "{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))' }",
        ),
        styleSource(
          'pleat',
          'gallery',
          "{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))' }",
        ),
      )
    case 'defensive-hover-media':
      return pair(
        styleSource(
          'stylex',
          'link',
          "{ color: { default: 'currentColor', ':hover': 'transparent' } }",
        ),
        styleSource(
          'stylex',
          'link',
          "{ color: { default: 'currentColor', '@media (hover: hover)': { default: null, ':hover': 'transparent' } } }",
        ),
        { file: 'src/stylex/link.stylex.ts' },
      )
    case 'defensive-bg-image-fallback':
      return pair(
        styleSource(
          'pleat',
          'hero',
          "{ backgroundImage: 'url(/hero.png)', padding: '2rem' }",
        ),
        styleSource(
          'pleat',
          'hero',
          "{ backgroundColor: 'transparent', backgroundImage: 'url(/hero.png)', backgroundRepeat: 'no-repeat', padding: '2rem' }",
        ),
      )
    case 'defensive-background-repeat':
      return pair(
        styleSource(
          'pleat',
          'hero',
          "{ backgroundColor: 'transparent', backgroundImage: 'url(/logo.png)' }",
        ),
        styleSource(
          'pleat',
          'hero',
          "{ backgroundColor: 'transparent', backgroundImage: 'url(/logo.png)', backgroundRepeat: 'no-repeat' }",
        ),
      )
    case 'defensive-css-var-fallback':
      return pair(
        styleSource('pleat', 'banner', "{ top: 'var(--banner-top)' }"),
        styleSource('pleat', 'banner', "{ top: 'var(--banner-top, 0px)' }"),
      )
    case 'defensive-flex-min-size': {
      const row = (child: string) =>
        v(wrapper('flex gap-2', wrapper(child, "'A very long section title'")))
      return pair(row('truncate'), row('min-w-0 truncate'))
    }
    case 'defensive-image-object-fit': {
      const pic = (className: string) =>
        v(
          `h.img.class('${className}').attrs({ src: '/avatar.jpg', alt: 'Profile' })`,
        )
      return pair(
        pic('h-16 w-16 rounded-full'),
        pic('h-16 w-16 rounded-full object-cover'),
      )
    }
    case 'defensive-input-font-size': {
      const field = (size: string) =>
        v(
          `h.input.class('w-full rounded-md border px-3 py-2 ${size}').attr('aria-label', 'Search')`,
        )
      return pair(field('text-sm'), field('text-base'))
    }
    case 'defensive-sticky-grid-align': {
      const frame = (alignment: string) =>
        v(
          wrapper(
            'grid grid-cols-4 gap-6',
            `${wrapper(alignment, "'Nav'")}, h.div.children('Content')`,
          ),
        )
      return pair(frame('sticky top-0'), frame('sticky top-0 self-start'))
    }
    case 'defensive-overscroll-contain': {
      const overlay = (className: string) =>
        v(
          `h.dialog.attr('open', '').children(${wrapper(className, "'Links'")})`,
        )
      return pair(
        overlay('h-full overflow-y-auto p-4'),
        overlay('h-full overflow-y-auto overscroll-contain p-4'),
      )
    }
    case 'defensive-prefer-min-size':
      return pair(
        div('w-[20rem] shrink-0', 'Sidebar'),
        div('min-w-80 shrink-0', 'Sidebar'),
      )
    default:
      throw new Error(`Missing Effect UI lint example: ${item.rule}/${item.id}`)
  }
}

export const effectCasesFor = (renderer: LintDocsRenderer) =>
  LINT_CASES.filter(item => item.renderers.includes(renderer)).map(item =>
    effectLintCase(item, renderer),
  )

const badge = `${header}
export const Badge = <Msg>(h: Html.H<Msg>, label: string) =>
  h.span.class('badge').children(label)
`

export const effectLintCliCases = LINT_CLI_CASES.map(item => {
  if (item.check === 'doctor')
    return {
      ...item,
      bad: { ...item.bad, contents: badge },
      good: {
        ...item.good,
        contents: badge.replace(
          'export const Badge',
          '// Registered with creaseui-lint init\nexport const Badge',
        ),
      },
    }
  if (item.check === 'scope')
    return {
      ...item,
      bad: {
        ...item.bad,
        contents: `import { fileURLToPath } from 'node:url'
import { creaseui } from '@creaseui/lint'

export default [
  ...creaseui({ rootDir: fileURLToPath(new URL('.', import.meta.url)) }),
  { ignores: ['src/feature.ts'] },
]
`,
      },
      good: {
        ...item.good,
        contents: view('tailwind', buttonText('Save changes'), ['Button']),
      },
    }
  return item
})
