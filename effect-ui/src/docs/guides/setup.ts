import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'

import { CodeBlock } from '#components'
import { docsRenderer, rendererChoices, rendererPath } from '../routes'
import type { DocsGuide, DocsMessage } from '../types'
import { exampleApplicationSource } from '../pages/source'

const renderer = docsRenderer(import.meta.env.MODE)
const registryUrl = `${window.location.origin}/.registry/{name}.json`
const snapshot = '5ea1d77'
const setups = {
  tailwind: {
    name: 'Tailwind',
    requirement:
      'Tailwind CSS 4 compiles the utility classes in the installed views.',
    tooling:
      'npm install -D vite typescript @types/node tailwindcss @tailwindcss/vite',
    stylesheet: `@import 'tailwindcss';`,
    install:
      'npx shadcn@latest add @crease-effect/effect-button @crease-effect/effect-dialog',
    files: [
      ['src/ui/effect/ui/button.ts', 'The Button view, variants, and sizes.'],
      [
        'src/ui/effect/ui/dialog.ts',
        'The Dialog view, including its trigger and popup.',
      ],
      [
        'src/ui/effect/behaviors/',
        'Wrappers around the Effect UI kit primitives.',
      ],
      [
        'src/styles.css',
        'The default theme variables, dark mode, and the Tailwind token mapping.',
      ],
    ],
  },
  stylex: {
    name: 'StyleX',
    requirement:
      'The StyleX Vite plugin compiles the installed component styles.',
    tooling:
      'npm install @stylexjs/stylex\nnpm install -D vite typescript @types/node @stylexjs/unplugin',
    stylesheet: `@import './crease-theme.css';`,
    install:
      'npx shadcn@latest add @crease-effect/stylex-effect-components @crease-effect/crease-theme-css',
    files: [
      ['src/ui/effect/stylex/index.ts', 'Renderer-specific component exports.'],
      [
        'src/ui/effect/stylex/*.stylex.ts',
        'StyleX declarations for the installed components.',
      ],
      [
        'src/ui/effect/ui/ and behaviors/',
        'Shared component views and Effect UI behaviors.',
      ],
      [
        'src/crease-theme.css',
        'Semantic variables and the base layer as plain CSS.',
      ],
    ],
  },
  pleat: {
    name: 'Pleat',
    requirement:
      'Pleat generates styles at runtime from typed component declarations.',
    tooling: 'npm install -D vite typescript @types/node',
    stylesheet: `@import './crease-theme.css';`,
    install:
      'npx shadcn@latest add @crease-effect/pleat-effect-components @crease-effect/crease-theme-css',
    files: [
      ['src/ui/effect/pleat/index.ts', 'Renderer-specific component exports.'],
      [
        'src/ui/effect/pleat/styles.ts',
        'Typed declarations that read the shared CSS variables.',
      ],
      [
        'src/lib/pleat/core/src/index.ts',
        'The installed runtime behind the @pleat/core alias.',
      ],
      [
        'src/crease-theme.css',
        'Semantic variables and the base layer as plain CSS.',
      ],
    ],
  },
} as const
const setup = setups[renderer]

type GuideHtml = Html.H<DocsMessage>

export const section = (
  h: GuideHtml,
  id: string,
  title: string,
  ...children: View.Input<DocsMessage>[]
) => h.section.attr('id', id).children(h.h2.children(title), ...children)

const code = (
  h: GuideHtml,
  id: string,
  title: string,
  language: string,
  source: string,
) =>
  CodeBlock(h, { id, title, language, width: '100%', props: { code: source } })

const link = (h: GuideHtml, href: string, label: string) =>
  h.a.class('docs-inline-link').attrs({ href }).children(label)

const rendererLinks = (h: GuideHtml) => {
  const current = new URL(window.location.href)
  const otherGuides = rendererChoices.flatMap(choice => {
    const href =
      choice.value === renderer
        ? undefined
        : rendererPath(current, renderer, choice.value)
    return href === undefined ? [] : [{ href, name: choice.label }]
  })
  return h.p.children(
    `This guide is for the ${setup.name} renderer.`,
    otherGuides.length === 0 ? undefined : ' See also ',
    ...otherGuides.flatMap(({ href, name }, index) => [
      index === 0 ? undefined : ' and ',
      link(h, href, `${name} setup`),
    ]),
    otherGuides.length === 0 ? undefined : '.',
  )
}

const componentsJson = JSON.stringify(
  {
    $schema: 'https://ui.shadcn.com/schema.json',
    style: 'new-york',
    rsc: false,
    tsx: true,
    tailwind: {
      config: '',
      css: 'src/styles.css',
      baseColor: 'neutral',
      cssVariables: true,
    },
    aliases: {
      components: '@/components',
      utils: '@/lib/utils',
      ui: '@/ui',
      lib: '@/lib',
      hooks: '@/hooks',
    },
    registries: { '@crease-effect': registryUrl },
  },
  null,
  2,
)

const vitePlugin = {
  tailwind: {
    import: "import tailwindcss from '@tailwindcss/vite'",
    config: '  plugins: [tailwindcss()],\n',
  },
  stylex: {
    import: "import stylex from '@stylexjs/unplugin'",
    config: `  plugins: [
    stylex.vite({ styleResolution: 'property-specificity', sxPropName: false }),
  ],
`,
  },
  pleat: { import: '', config: '' },
}[renderer]
const viteConfig = `import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
${vitePlugin.import === '' ? '' : `${vitePlugin.import}\n`}
export default defineConfig({
${vitePlugin.config}  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),${
        renderer === 'pleat'
          ? `
      '@pleat/core': fileURLToPath(
        new URL('./src/lib/pleat/core/src/index.ts', import.meta.url),
      ),`
          : ''
      }
    },
    dedupe: ['effect'],
  },
})`

const tsconfig = JSON.stringify(
  {
    compilerOptions: {
      module: 'ESNext',
      moduleResolution: 'Bundler',
      target: 'ES2022',
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      types: ['vite/client'],
      paths: {
        '@/*': ['./src/*'],
        ...(renderer === 'pleat'
          ? { '@pleat/core': ['./src/lib/pleat/core/src/index.ts'] }
          : {}),
      },
    },
    include: ['src'],
  },
  null,
  2,
)

const componentImports =
  renderer === 'tailwind'
    ? {
        button: "import { Button } from '@/ui/effect/ui/button'",
        dialog: "import { Dialog } from '@/ui/effect/ui/dialog'",
      }
    : {
        button: `import { Button } from '@/ui/effect/${renderer}'`,
        dialog: `import { Dialog } from '@/ui/effect/${renderer}'`,
      }

const appImports = (withDialog: boolean) =>
  [
    componentImports.button,
    ...(withDialog ? [componentImports.dialog] : []),
    "import './styles.css'",
  ].join('\n')

const starter = exampleApplicationSource({
  imports: appImports(false),
  body: "Button(h, { variant: 'outline' }).children('Hello, Effect UI')",
  mainClassName: false,
})

const controlled = exampleApplicationSource({
  imports: `import { UiSchema } from '@effect/ui'\n${appImports(true)}`,
  state: {
    declarations:
      'const Message = UiSchema.TaggedEnum({ SetOpen: { open: Schema.Boolean } })',
    model: 'Schema.Struct({ open: Schema.Boolean })',
    message: 'Message',
    init: '() => ({ open: false })',
    update: '{ SetOpen: ($, { open }) => $.evolve({ open }) }',
  },
  body: `Dialog(h, {
        key: 'details',
        title: 'Details',
        trigger: Button(h, { variant: 'outline' }).children('Show details'),
        content: h.p.children('The parent owns the open state.'),
        props: { open: model.open },
        onEmit: event => {
          if (event._tag === 'Opened') return Message.SetOpen({ open: true })
          if (event._tag === 'Closed') return Message.SetOpen({ open: false })
        },
      })`,
  mainClassName: false,
})

const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My Effect UI app</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>`

const fileTable = (h: GuideHtml) =>
  h.div
    .class('guide-token-table-wrapper')
    .children(
      h.table
        .class('guide-token-table')
        .children(
          h.thead.children(
            h.tr.children(
              h.th.attr('scope', 'col').children('File'),
              h.th.attr('scope', 'col').children('Contents'),
            ),
          ),
          h.tbody.children(
            setup.files.map(([path, description]) =>
              h.tr
                .key(path)
                .children(
                  h.th.attr('scope', 'row').children(h.code.children(path)),
                  h.td.children(description),
                ),
            ),
          ),
        ),
    )

export const gettingStarted: DocsGuide = {
  title: 'Get Started',
  description: `Set up an Effect UI app for the ${setup.name} renderer, install CreaseUI components as source, and use them in your views.`,
  toc: [
    ['before-you-start', 'Before you start'],
    ['install-dependencies', 'Install dependencies'],
    ['configure-vite', 'Configure Vite'],
    ['add-the-stylesheet', 'Add the stylesheet'],
    ['configure-the-cli', 'Configure the CLI'],
    ['install-components', 'Install components'],
    ['use-components', 'Use components'],
    ['next-steps', 'Next steps'],
  ],
  view: h =>
    h.div.children(
      section(
        h,
        'before-you-start',
        'Before you start',
        rendererLinks(h),
        h.p.children(
          'CreaseUI is a source registry for Effect UI. The shadcn CLI copies the components you choose into your project, where you can inspect and edit their TypeScript.',
        ),
        h.p.children(
          setup.requirement,
          ' Start with a Vite project and Node.js 22.12 or later. This guide uses Effect 4.1.5 and the Effect UI snapshot pinned by the catalog.',
        ),
      ),
      section(
        h,
        'install-dependencies',
        'Install dependencies',
        h.p.children(
          'Install the Effect runtime, Effect UI, its UI kit, and the tooling for your renderer.',
        ),
        code(
          h,
          'setup-runtime',
          'Install Effect UI',
          'bash',
          `npm install effect@4.1.5 "@effect/ui@https://pkg.pr.new/Effect-TS/ui/@effect/ui@${snapshot}" "@effect/ui-kit@https://pkg.pr.new/Effect-TS/ui/@effect/ui-kit@${snapshot}"`,
        ),
        code(
          h,
          'setup-tooling',
          `Install ${setup.name} tooling`,
          'bash',
          setup.tooling,
        ),
      ),
      section(
        h,
        'configure-vite',
        'Configure Vite',
        h.p.children(
          'Use the same source aliases in Vite and TypeScript. Vite deduplicates Effect so the app and installed components share one runtime.',
        ),
        code(h, 'setup-vite', 'vite.config.ts', 'typescript', viteConfig),
        code(h, 'setup-typescript', 'tsconfig.json', 'json', tsconfig),
      ),
      section(
        h,
        'add-the-stylesheet',
        'Add the stylesheet',
        h.p.children(
          'Create ',
          h.code.children('src/styles.css'),
          ' and import it in your entry module. ',
          renderer === 'tailwind'
            ? 'The installer adds theme variables and their Tailwind mapping to this stylesheet.'
            : 'The installation below adds the plain CSS theme imported here.',
        ),
        code(h, 'setup-css', 'src/styles.css', 'css', setup.stylesheet),
        code(
          h,
          'setup-css-import',
          'Import the stylesheet from src/main.ts',
          'typescript',
          "import './styles.css'",
        ),
      ),
      section(
        h,
        'configure-the-cli',
        'Configure the CLI',
        import.meta.env.DEV
          ? h.p.children(
              'In the CreaseUI checkout, generate the registry and keep this server running while you install components.',
            )
          : undefined,
        import.meta.env.DEV
          ? code(
              h,
              'setup-registry',
              'Build the local registry',
              'bash',
              'npm --prefix effect-ui run registry:build',
            )
          : undefined,
        h.p.children(
          'Add ',
          h.code.children('components.json'),
          ' at your app root. Keep ',
          h.code.children('tsx: true'),
          ' for TypeScript output. The stylesheet entry tells the installer where to put the theme.',
        ),
        code(
          h,
          'setup-components-config',
          'components.json',
          'json',
          componentsJson,
        ),
      ),
      section(
        h,
        'install-components',
        'Install components',
        h.p.children(
          renderer === 'tailwind'
            ? 'Install Button and Dialog from your application directory. Each item pulls in its registry dependencies.'
            : `Install the ${setup.name} component bundle and its plain CSS theme from your application directory.`,
        ),
        code(
          h,
          'setup-install',
          `Install ${setup.name} components`,
          'bash',
          setup.install,
        ),
        fileTable(h),
      ),
      section(
        h,
        'use-components',
        'Use components',
        h.h3.children('Render a stateless component'),
        h.p.children(
          'The HTML entry provides the root element. Mount your Effect UI component with ',
          h.code.children('BrowserHost.mount'),
          ' and pass the installed Button to its view.',
        ),
        code(h, 'setup-index', 'index.html', 'html', indexHtml),
        code(h, 'setup-button-app', 'src/main.ts', 'typescript', starter),
        h.h3.children('Compose a stateful component'),
        h.p.children(
          'Keep durable state in the parent model. Pass it to the component in ',
          h.code.children('props'),
          ' and map emitted events back to parent messages with ',
          h.code.children('onEmit'),
          '. The Dialog manages focus and dismissal.',
        ),
        code(h, 'setup-dialog-app', 'src/main.ts', 'typescript', controlled),
        h.p.children(
          'Run Vite from your application directory to open the example.',
        ),
        code(h, 'setup-run-vite', 'Start your app', 'bash', 'npx vite'),
        renderer === 'pleat'
          ? h.p.children(
              'For server-rendered Pleat views, include ',
              h.code.children('Sheet.styleTag(rendered.html)'),
              ' in the document head.',
            )
          : undefined,
      ),
      section(
        h,
        'next-steps',
        'Next steps',
        h.ul
          .class('guide-next-steps')
          .children(
            h.li.children(
              link(h, '/docs/components/button', 'Explore Button'),
              ' for stateless rendering and variants.',
            ),
            h.li.children(
              link(h, '/docs/components/dialog', 'Explore Dialog'),
              ' for state and parent composition.',
            ),
            h.li.children(
              link(h, '/docs/theming', 'Read the Theming guide'),
              ' to customize colors, radius, and dark mode.',
            ),
          ),
      ),
    ),
}
