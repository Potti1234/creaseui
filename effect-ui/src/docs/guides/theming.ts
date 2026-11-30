import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'

import { Code, CodeBlock, Typography } from '#components'
import { docsRenderer, rendererChoices, rendererPath } from '../routes'
import type { DocsGuide, DocsMessage } from '../types'
import { section } from './setup'

const renderer = docsRenderer(import.meta.env.MODE)
const rendererNames = { tailwind: 'Tailwind', stylex: 'StyleX', pleat: 'Pleat' }
const rendererName = rendererNames[renderer]

const tokens = [
  ['--background', 'Main page and app surface.'],
  ['--foreground', 'Default text on the main surface.'],
  ['--card', 'Card surface.'],
  ['--card-foreground', 'Text on cards.'],
  ['--popover', 'Menus, popovers, and other floating surfaces.'],
  ['--popover-foreground', 'Text on floating surfaces.'],
  ['--primary', 'Primary actions and selected states.'],
  ['--primary-foreground', 'Text and icons on primary surfaces.'],
  ['--secondary', 'Secondary action surfaces.'],
  ['--secondary-foreground', 'Text on secondary surfaces.'],
  ['--muted', 'Quiet surfaces such as placeholders and code panels.'],
  ['--muted-foreground', 'Supporting text and low emphasis labels.'],
  ['--accent', 'Hover and highlighted surfaces.'],
  ['--accent-foreground', 'Text on accent surfaces.'],
  ['--destructive', 'Destructive actions and error emphasis.'],
  ['--border', 'Dividers and default component borders.'],
  ['--input', 'Form control borders and input surfaces.'],
  ['--ring', 'Keyboard focus rings.'],
  ['--chart-1', 'First chart series.'],
  ['--chart-2', 'Second chart series.'],
  ['--chart-3', 'Third chart series.'],
  ['--chart-4', 'Fourth chart series.'],
  ['--chart-5', 'Fifth chart series.'],
  ['--success', 'Successful states and actions.'],
  ['--warning', 'Warnings and cautionary states.'],
  ['--sidebar', 'Sidebar surface.'],
  ['--sidebar-foreground', 'Default sidebar text and icons.'],
  ['--sidebar-primary', 'Primary actions inside a sidebar.'],
  ['--sidebar-primary-foreground', 'Text and icons on sidebar primary.'],
  ['--sidebar-accent', 'Hover and selected surfaces in a sidebar.'],
  ['--sidebar-accent-foreground', 'Text on sidebar accent surfaces.'],
  ['--sidebar-border', 'Sidebar dividers and component borders.'],
  ['--sidebar-ring', 'Keyboard focus rings inside a sidebar.'],
] as const

const themeTokens = [
  ...tokens,
  ['--radius', 'Base corner radius used to derive component radii.'],
] as const

const tailwindThemeTokens = [
  ['--font-sans', 'Sans-serif font stack used by the font-sans utility.'],
  ...tokens.map(
    ([token]) =>
      [
        `--color-${token.slice(2)}`,
        `Maps to ${token} for color utilities.`,
      ] as const,
  ),
  ['--radius-sm', 'Uses calc(var(--radius) - 4px).'],
  ['--radius-md', 'Uses calc(var(--radius) - 2px).'],
  ['--radius-lg', 'Uses --radius directly.'],
  ['--radius-xl', 'Uses calc(var(--radius) + 4px).'],
] as const

const stylexSurfaceAliases = [
  ['--stylex-destructive-surface', 'Solid destructive surface.'],
  ['--stylex-soft-destructive-surface', 'Low emphasis destructive surface.'],
  [
    '--stylex-soft-destructive-hover',
    'Hover surface for soft destructive actions.',
  ],
  ['--stylex-muted-hover', 'Muted hover surface.'],
  [
    '--stylex-input-surface',
    'Input surface, including its dark mode treatment.',
  ],
  ['--stylex-outline-surface', 'Outline button surface.'],
  ['--stylex-outline-hover', 'Outline button hover surface.'],
] as const

const themeOverride = `:root,
.light {
  --background: oklch(0.99 0.01 200);
  --foreground: oklch(0.2 0.03 250);
  --primary: oklch(0.55 0.18 205);
  --primary-foreground: oklch(0.99 0.01 200);
  --radius: 0.75rem;
}

.dark {
  --background: oklch(0.16 0.02 250);
  --foreground: oklch(0.96 0.01 200);
  --primary: oklch(0.72 0.13 190);
  --primary-foreground: oklch(0.16 0.02 250);
  --radius: 0.75rem;
}`

const stylexTokens = `// src/ui/effect/stylex/styles.stylex.ts (installed)
import * as stylex from '@stylexjs/stylex'

export const buttonVariants = stylex.create({
  default: {
    color: 'var(--primary-foreground)',
    backgroundColor: {
      default: 'var(--primary)',
      ':hover': 'color-mix(in oklab, var(--primary) 80%, transparent)',
    },
  },
})`

const pleatTokens = `// src/ui/effect/pleat/styles.ts (installed)
import { Style, When } from '@pleat/core'

const primaryButton = Style.make({
  color: 'var(--primary-foreground)',
  backgroundColor: 'var(--primary)',
}).pipe(
  Style.when(When.hover, {
    backgroundColor: 'color-mix(in oklab, var(--primary) 80%, transparent)',
  }),
)`

const scopedTheme = `.terminal-theme {
  --background: #0a0a0a;
  --foreground: #b9b9c0;
  --border: #26262a;
  background: var(--background);
  color: var(--foreground);
}`

const scopedView = `import type { Html } from '@effect/ui/html'
import { Button } from '@/ui/effect/pleat'

export const terminalActions = <Msg>(h: Html.H<Msg>) =>
  h.section.class('terminal-theme').children(
    Button(h, { variant: 'outline' }).children('Copy output'),
  )`

const paragraph = (
  h: Html.H<DocsMessage>,
  ...children: View.Children<DocsMessage, never>
) => Typography(h, { variant: 'muted', children })

const inlineCode = (h: Html.H<DocsMessage>, text: string) =>
  Code(h, { children: [text] })

const tokenTable = (
  h: Html.H<DocsMessage>,
  rows: ReadonlyArray<readonly [string, string]>,
) =>
  h.div
    .class('guide-token-table-wrapper')
    .children(
      h.table
        .class('guide-token-table')
        .children(
          h.thead.children(
            h.tr.children(
              h.th.attr('scope', 'col').children('Token'),
              h.th.attr('scope', 'col').children('Purpose'),
            ),
          ),
          h.tbody.children(
            rows.map(([token, purpose]) =>
              h.tr
                .key(token)
                .children(
                  h.th
                    .class('guide-token-name')
                    .attr('scope', 'row')
                    .children(inlineCode(h, token)),
                  h.td.children(purpose),
                ),
            ),
          ),
        ),
    )

const snippet = (
  h: Html.H<DocsMessage>,
  id: string,
  title: string,
  language: 'css' | 'typescript',
  code: string,
) =>
  CodeBlock(h, {
    id,
    title,
    language,
    props: { code },
    width: '100%',
  })

const rendererLinks = (h: Html.H<DocsMessage>) => {
  const location = new URL(window.location.href)
  const otherRenderers = rendererChoices.filter(
    choice => choice.value !== renderer,
  )
  return paragraph(
    h,
    `This theming guide is for the ${rendererName} renderer. The `,
    ...otherRenderers.map(({ value, label }, index) => {
      const href = rendererPath(location, renderer, value)
      const text = `${label} theming guide`
      return h.span
        .key(value)
        .children(
          index === 0 ? undefined : ' and ',
          href === undefined
            ? text
            : h.a.class('docs-inline-link').attr('href', href).children(text),
        )
    }),
    ' cover the other renderers. Each renderer uses the same component props and behavior.',
  )
}

export const theming: DocsGuide = {
  title: 'Theming',
  description: `Customize the ${rendererName} components through the shared semantic theme tokens.`,
  toc: [
    ['theme-contract', 'Theme tokens'],
    ...(renderer === 'tailwind'
      ? []
      : ([
          ['how-components-read-the-theme', 'How components read the theme'],
        ] as const)),
    ['change-the-theme', 'Change the theme'],
    ['dark-mode', 'Dark mode'],
    ...(renderer === 'pleat'
      ? ([['scoped-themes', 'Scoped themes']] as const)
      : []),
    ['component-customization', 'Component customization'],
    ['theme-builder', 'Theme builder'],
  ],
  view: h =>
    h.div.children(
      section(
        h,
        'theme-contract',
        'Theme tokens',
        rendererLinks(h),
        paragraph(
          h,
          'Crease UI styles components with semantic CSS variables. One palette updates buttons, inputs, overlays, charts, and sidebars together, while each component’s props control its behavior and layout.',
        ),
        renderer === 'tailwind'
          ? paragraph(
              h,
              'Tailwind registry components depend on ',
              inlineCode(h, 'crease-theme'),
              '. The CLI writes its light and dark values into the stylesheet named by ',
              inlineCode(h, 'tailwind.css'),
              ' in ',
              inlineCode(h, 'components.json'),
              ' and maps them to Tailwind utilities.',
            )
          : paragraph(
              h,
              'For a plain CSS theme, install ',
              inlineCode(h, '@crease-effect/crease-theme-css'),
              ' and import ',
              inlineCode(h, 'src/crease-theme.css'),
              ' from your entry stylesheet. It defines the semantic variables and the document base styles.',
            ),
        tokenTable(h, themeTokens),
        renderer === 'tailwind'
          ? h.h3.children('Tailwind utility tokens')
          : renderer === 'stylex'
            ? h.h3.children('StyleX surface aliases')
            : undefined,
        renderer === 'tailwind'
          ? paragraph(
              h,
              'The @theme inline block publishes color aliases, the sans-serif font token, and four radius utilities. They use the variables above and power classes such as bg-background and rounded-lg.',
            )
          : renderer === 'stylex'
            ? paragraph(
                h,
                'The shared stylesheet also publishes these aliases. Custom StyleX recipes can use them to give a surface or hover color its own override.',
              )
            : undefined,
        renderer === 'tailwind'
          ? tokenTable(h, tailwindThemeTokens)
          : renderer === 'stylex'
            ? tokenTable(h, stylexSurfaceAliases)
            : undefined,
      ),
      renderer === 'tailwind'
        ? undefined
        : section(
            h,
            'how-components-read-the-theme',
            'How components read the theme',
            paragraph(
              h,
              'The installed recipes reference the semantic CSS variables directly in ',
              inlineCode(
                h,
                renderer === 'stylex' ? 'stylex.create' : 'Style.make',
              ),
              '. Changing a variable restyles every component that uses that role.',
            ),
            snippet(
              h,
              'guide-theme-renderer',
              `${rendererName} styles using the theme variables`,
              'typescript',
              renderer === 'stylex' ? stylexTokens : pleatTokens,
            ),
          ),
      section(
        h,
        'change-the-theme',
        'Change the theme',
        renderer === 'tailwind'
          ? paragraph(
              h,
              'Edit the ',
              inlineCode(h, ':root'),
              ' and ',
              inlineCode(h, '.dark'),
              ' values in the stylesheet selected by ',
              inlineCode(h, 'components.json'),
              '. Keep the ',
              inlineCode(h, '@theme inline'),
              ' mapping so the variables stay available as utilities such as ',
              inlineCode(h, 'bg-background'),
              ', ',
              inlineCode(h, 'text-foreground'),
              ', and ',
              inlineCode(h, 'rounded-lg'),
              '.',
            )
          : paragraph(
              h,
              'Override the variables in your stylesheet after the ',
              inlineCode(h, 'crease-theme.css'),
              ' import, or edit the installed stylesheet directly.',
            ),
        snippet(
          h,
          'guide-theme-override',
          'Override primary colors and radius for light and dark mode',
          'css',
          renderer === 'tailwind'
            ? themeOverride
            : `/* src/styles.css */\n@import './crease-theme.css';\n\n${themeOverride}`,
        ),
        paragraph(
          h,
          'The example changes the page surface, foreground, primary color, and radius. Set every variable you change in both blocks so the theme stays legible in light and dark mode.',
        ),
      ),
      section(
        h,
        'dark-mode',
        'Dark mode',
        paragraph(
          h,
          'Add or remove the ',
          inlineCode(h, '.dark'),
          ' class on the document root or on an ancestor of the themed components. ',
          renderer === 'tailwind'
            ? 'Existing utility classes resolve against the active variable block.'
            : `${rendererName} recipes read the active variables without recompiling.`,
        ),
      ),
      renderer === 'pleat'
        ? section(
            h,
            'scoped-themes',
            'Scoped themes',
            paragraph(
              h,
              'Override the semantic CSS variables on a subtree root to theme that part of the application. Descendant Pleat components resolve the inherited values.',
            ),
            snippet(
              h,
              'guide-theme-scope-css',
              'Override tokens for one subtree',
              'css',
              scopedTheme,
            ),
            snippet(
              h,
              'guide-theme-scope-view',
              'Apply the theme to the subtree',
              'typescript',
              scopedView,
            ),
          )
        : undefined,
      section(
        h,
        'component-customization',
        'Component customization',
        paragraph(
          h,
          'Use semantic tokens for changes that should apply across the app, and a component’s documented ',
          inlineCode(h, 'variant'),
          ' and ',
          inlineCode(h, 'size'),
          ' for supported visual choices. Use the component’s ',
          inlineCode(h, 'className'),
          ' prop, where available, to place it in its parent layout.',
        ),
        paragraph(
          h,
          'Edit the installed source to change a component’s own styling. The component pages document its exports.',
        ),
      ),
      section(
        h,
        'theme-builder',
        'Create a theme preset',
        paragraph(
          h,
          'The Create page lets you adjust the color palette, chart colors, radius, typography, and sidebar treatment together. Copy its registry JSON to keep the preset reproducible, or copy the generated CSS variables into your stylesheet.',
        ),
        h.a
          .class('docs-guide-link')
          .attr('href', '/create')
          .children('Open the theme builder'),
      ),
    ),
}
