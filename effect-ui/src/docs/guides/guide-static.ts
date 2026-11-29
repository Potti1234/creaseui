// Generated from the Foldkit guide initial render. Do not edit manually.
import type { SerializedNode } from './tutorial-static'

export const guideDom: Readonly<Record<string, readonly SerializedNode[]>> = {
  '/docs/getting-started': [
    {
      tag: 'div',
      className: 'mx-auto flex max-w-4xl flex-col gap-12',
      attrs: {},
      children: [
        {
          tag: 'header',
          className: '',
          attrs: {},
          children: [
            {
              tag: 'div',
              className: 'mb-4 flex flex-wrap items-center gap-2',
              attrs: {
                'aria-label': 'Breadcrumb',
              },
              children: [
                {
                  tag: 'a',
                  className:
                    'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                  attrs: {
                    href: '/docs/getting-started',
                  },
                  children: [
                    {
                      tag: 'span',
                      className: 'text-sm leading-5 text-inherit inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'inherit',
                      },
                      children: ['Docs'],
                    },
                  ],
                },
                {
                  tag: 'span',
                  className: '',
                  attrs: {
                    'aria-hidden': 'true',
                  },
                  children: [
                    {
                      tag: 'span',
                      className:
                        'text-sm leading-5 text-muted-foreground inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'secondary',
                      },
                      children: ['/'],
                    },
                  ],
                },
                {
                  tag: 'span',
                  className: '',
                  attrs: {
                    'aria-current': 'page',
                  },
                  children: [
                    {
                      tag: 'span',
                      className:
                        'text-sm leading-5 text-muted-foreground inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'secondary',
                      },
                      children: ['Get Started'],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'h1',
              className:
                'text-foreground block text-balance text-[2.1875rem] leading-[2.75rem] font-normal',
              attrs: {
                'data-slot': 'heading',
                'data-level': '1',
                'data-color': 'primary',
              },
              children: ['Get Started'],
            },
            {
              tag: 'div',
              className: 'mt-4 max-w-[70ch]',
              attrs: {},
              children: [
                {
                  tag: 'p',
                  className: 'text-xl text-muted-foreground',
                  attrs: {
                    'data-slot': 'typography-lead',
                  },
                  children: [
                    'Set up a Foldkit app for the Tailwind renderer, install Crease UI components as source, and use them in your views.',
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'before-you-start',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Before you start'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'This guide is for the Tailwind renderer. The ',
                {
                  tag: 'a',
                  className:
                    'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                  attrs: {
                    target: '_blank',
                    rel: 'noreferrer',
                    href: 'https://stylex.creaseui.com/docs/getting-started',
                  },
                  children: [
                    {
                      tag: 'span',
                      className: 'text-sm leading-5 text-inherit inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'inherit',
                      },
                      children: ['StyleX guide'],
                    },
                  ],
                },
                ' and ',
                {
                  tag: 'a',
                  className:
                    'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                  attrs: {
                    target: '_blank',
                    rel: 'noreferrer',
                    href: 'https://pleat.creaseui.com/docs/getting-started',
                  },
                  children: [
                    {
                      tag: 'span',
                      className: 'text-sm leading-5 text-inherit inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'inherit',
                      },
                      children: ['Pleat guide'],
                    },
                  ],
                },
                ' cover the other renderers. Every component exists in all three with the same props and behavior.',
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Crease UI is a source registry for Foldkit. The shadcn CLI copies the TypeScript files you choose into your application, where you can inspect and edit them. Your app keeps its own Foldkit and Effect versions.',
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'The Tailwind renderer styles components with Tailwind CSS 4 utility classes, compiled by the Tailwind Vite plugin.',
                ' Start with Node.js 22 or newer and a Foldkit Vite app. For the currently validated versions, see the ',
                {
                  tag: 'a',
                  className:
                    'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                  attrs: {
                    target: '_blank',
                    rel: 'noreferrer',
                    href: 'https://github.com/Potti1234/creaseui/blob/main/compatibility.json',
                  },
                  children: [
                    {
                      tag: 'span',
                      className: 'text-sm leading-5 text-inherit inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'inherit',
                      },
                      children: ['compatibility matrix'],
                    },
                  ],
                },
                '.',
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'install-dependencies',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Install dependencies'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                "Install Foldkit, Effect and the Tailwind tooling. The CLI adds each component's own packages when you install it.",
              ],
            },
            {
              tag: 'pre',
              className:
                'relative isolate flex flex-col m-0 overflow-hidden rounded-md border bg-muted',
              attrs: {
                'data-slot': 'code-block',
                'data-size': 'md',
                'data-container': 'card',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'flex items-center justify-between px-4 py-2 bg-muted sticky top-0 z-10',
                  attrs: {
                    'data-slot': 'code-block-header',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        'flex items-center flex-1 min-w-0 p-0 border-none bg-transparent text-start [font:inherit] outline-none',
                      attrs: {},
                      children: [
                        {
                          tag: 'span',
                          className:
                            'flex items-center font-mono text-xs leading-5 font-medium text-muted-foreground',
                          attrs: {
                            'data-slot': 'code-block-title',
                          },
                          children: [
                            'Install the Tailwind app dependencies',
                            ' — ',
                            'bash',
                          ],
                        },
                      ],
                    },
                    {
                      tag: 'button',
                      className:
                        "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3 text-muted-foreground",
                      attrs: {
                        'data-slot': 'button',
                        'data-state': 'idle',
                        'aria-label': 'Copy code',
                        'data-variant': 'ghost',
                        'data-size': 'icon-xs',
                        type: 'button',
                        tabindex: '0',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: '',
                          attrs: {
                            'data-slot': 'button-content',
                          },
                          children: [
                            {
                              tag: 'img',
                              className: 'lucide lucide-copy',
                              attrs: {
                                src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                alt: '',
                                width: '12',
                                height: '12',
                                'aria-hidden': 'true',
                              },
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  tag: 'div',
                  className: 'overflow-auto',
                  attrs: {
                    'data-slot': 'code-block-scroll-container',
                    role: 'group',
                    'aria-label': 'bash',
                    tabindex: '0',
                  },
                  children: [
                    {
                      tag: 'div',
                      className: 'flex min-w-fit -mt-2',
                      attrs: {},
                      children: [
                        {
                          tag: 'code',
                          className:
                            'block flex-1 py-3 px-4 m-0 font-mono text-foreground [tab-size:2] text-sm whitespace-pre',
                          attrs: {
                            'data-slot': 'code-block-code',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    'npm install foldkit effect @effect/platform-browser tailwindcss',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    'npm install -D vite typescript @foldkit/vite-plugin @tailwindcss/vite',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'configure-vite',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Configure Vite'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Add the Foldkit plugin, the Tailwind plugin and the @ alias.',
              ],
            },
            {
              tag: 'pre',
              className:
                'relative isolate flex flex-col m-0 overflow-hidden rounded-md border bg-muted',
              attrs: {
                'data-slot': 'code-block',
                'data-size': 'md',
                'data-container': 'card',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'flex items-center justify-between px-4 py-2 bg-muted sticky top-0 z-10',
                  attrs: {
                    'data-slot': 'code-block-header',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        'flex items-center flex-1 min-w-0 p-0 border-none bg-transparent text-start [font:inherit] outline-none',
                      attrs: {},
                      children: [
                        {
                          tag: 'span',
                          className:
                            'flex items-center font-mono text-xs leading-5 font-medium text-muted-foreground',
                          attrs: {
                            'data-slot': 'code-block-title',
                          },
                          children: ['vite.config.ts', ' — ', 'typescript'],
                        },
                      ],
                    },
                    {
                      tag: 'button',
                      className:
                        "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3 text-muted-foreground",
                      attrs: {
                        'data-slot': 'button',
                        'data-state': 'idle',
                        'aria-label': 'Copy code',
                        'data-variant': 'ghost',
                        'data-size': 'icon-xs',
                        type: 'button',
                        tabindex: '0',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: '',
                          attrs: {
                            'data-slot': 'button-content',
                          },
                          children: [
                            {
                              tag: 'img',
                              className: 'lucide lucide-copy',
                              attrs: {
                                src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                alt: '',
                                width: '12',
                                height: '12',
                                'aria-hidden': 'true',
                              },
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  tag: 'div',
                  className: 'overflow-auto',
                  attrs: {
                    'data-slot': 'code-block-scroll-container',
                    role: 'group',
                    'aria-label': 'typescript',
                    tabindex: '0',
                  },
                  children: [
                    {
                      tag: 'div',
                      className: 'flex min-w-fit -mt-2',
                      attrs: {},
                      children: [
                        {
                          tag: 'code',
                          className:
                            'block flex-1 py-3 px-4 m-0 font-mono text-foreground [tab-size:2] text-sm whitespace-pre',
                          attrs: {
                            'data-slot': 'code-block-code',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                    ' fileURLToPath ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['from'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'node:url'"],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['​'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                    ' foldkit ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['from'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'@foldkit/vite-plugin'"],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    ' tailwindcss ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['from'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'@tailwindcss/vite'"],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                    ' defineConfig ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['from'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'vite'"],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['​'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['export'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['default'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['defineConfig'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  plugins',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['['],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['tailwindcss'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['foldkit'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [']'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  resolve',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    alias',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '      ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'@'"],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['fileURLToPath'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['new'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['URL'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'./src'"],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['.'],
                                    },
                                    'meta',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['.'],
                                    },
                                    'url',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Mirror the @ alias in tsconfig.json so TypeScript resolves the installed imports.',
              ],
            },
            {
              tag: 'pre',
              className:
                'relative isolate flex flex-col m-0 overflow-hidden rounded-md border bg-muted',
              attrs: {
                'data-slot': 'code-block',
                'data-size': 'md',
                'data-container': 'card',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'flex items-center justify-between px-4 py-2 bg-muted sticky top-0 z-10',
                  attrs: {
                    'data-slot': 'code-block-header',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        'flex items-center flex-1 min-w-0 p-0 border-none bg-transparent text-start [font:inherit] outline-none',
                      attrs: {},
                      children: [
                        {
                          tag: 'span',
                          className:
                            'flex items-center font-mono text-xs leading-5 font-medium text-muted-foreground',
                          attrs: {
                            'data-slot': 'code-block-title',
                          },
                          children: ['tsconfig.json', ' — ', 'json'],
                        },
                      ],
                    },
                    {
                      tag: 'button',
                      className:
                        "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3 text-muted-foreground",
                      attrs: {
                        'data-slot': 'button',
                        'data-state': 'idle',
                        'aria-label': 'Copy code',
                        'data-variant': 'ghost',
                        'data-size': 'icon-xs',
                        type: 'button',
                        tabindex: '0',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: '',
                          attrs: {
                            'data-slot': 'button-content',
                          },
                          children: [
                            {
                              tag: 'img',
                              className: 'lucide lucide-copy',
                              attrs: {
                                src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                alt: '',
                                width: '12',
                                height: '12',
                                'aria-hidden': 'true',
                              },
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  tag: 'div',
                  className: 'overflow-auto',
                  attrs: {
                    'data-slot': 'code-block-scroll-container',
                    role: 'group',
                    'aria-label': 'json',
                    tabindex: '0',
                  },
                  children: [
                    {
                      tag: 'div',
                      className: 'flex min-w-fit -mt-2',
                      attrs: {},
                      children: [
                        {
                          tag: 'code',
                          className:
                            'block flex-1 py-3 px-4 m-0 font-mono text-foreground [tab-size:2] text-sm whitespace-pre',
                          attrs: {
                            'data-slot': 'code-block-code',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['{'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"compilerOptions"'],
                                    },
                                    ': {',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"paths"'],
                                    },
                                    ': {',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '      ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"@/*"'],
                                    },
                                    ': [',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"./src/*"'],
                                    },
                                    ']',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['    }'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['  }'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['}'],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'add-the-stylesheet',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Add the stylesheet'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Create src/styles.css (components.json points the CLI at it below) and import it from your entry module. The first component you install writes the Crease theme variables and their Tailwind @theme mapping into this file.',
              ],
            },
            {
              tag: 'pre',
              className:
                'relative isolate flex flex-col m-0 overflow-hidden rounded-md border bg-muted',
              attrs: {
                'data-slot': 'code-block',
                'data-size': 'md',
                'data-container': 'card',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'flex items-center justify-between px-4 py-2 bg-muted sticky top-0 z-10',
                  attrs: {
                    'data-slot': 'code-block-header',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        'flex items-center flex-1 min-w-0 p-0 border-none bg-transparent text-start [font:inherit] outline-none',
                      attrs: {},
                      children: [
                        {
                          tag: 'span',
                          className:
                            'flex items-center font-mono text-xs leading-5 font-medium text-muted-foreground',
                          attrs: {
                            'data-slot': 'code-block-title',
                          },
                          children: ['Application stylesheet', ' — ', 'css'],
                        },
                      ],
                    },
                    {
                      tag: 'button',
                      className:
                        "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3 text-muted-foreground",
                      attrs: {
                        'data-slot': 'button',
                        'data-state': 'idle',
                        'aria-label': 'Copy code',
                        'data-variant': 'ghost',
                        'data-size': 'icon-xs',
                        type: 'button',
                        tabindex: '0',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: '',
                          attrs: {
                            'data-slot': 'button-content',
                          },
                          children: [
                            {
                              tag: 'img',
                              className: 'lucide lucide-copy',
                              attrs: {
                                src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                alt: '',
                                width: '12',
                                height: '12',
                                'aria-hidden': 'true',
                              },
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  tag: 'div',
                  className: 'overflow-auto',
                  attrs: {
                    'data-slot': 'code-block-scroll-container',
                    role: 'group',
                    'aria-label': 'css',
                    tabindex: '0',
                  },
                  children: [
                    {
                      tag: 'div',
                      className: 'flex min-w-fit -mt-2',
                      attrs: {},
                      children: [
                        {
                          tag: 'code',
                          className:
                            'block flex-1 py-3 px-4 m-0 font-mono text-foreground [tab-size:2] text-sm whitespace-pre',
                          attrs: {
                            'data-slot': 'code-block-code',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'comment',
                                      },
                                      children: ['/* src/styles.css */'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['@import'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"tailwindcss"'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'pre',
              className:
                'relative isolate flex flex-col m-0 overflow-hidden rounded-md border bg-muted',
              attrs: {
                'data-slot': 'code-block',
                'data-size': 'md',
                'data-container': 'card',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'flex items-center justify-between px-4 py-2 bg-muted sticky top-0 z-10',
                  attrs: {
                    'data-slot': 'code-block-header',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        'flex items-center flex-1 min-w-0 p-0 border-none bg-transparent text-start [font:inherit] outline-none',
                      attrs: {},
                      children: [
                        {
                          tag: 'span',
                          className:
                            'flex items-center font-mono text-xs leading-5 font-medium text-muted-foreground',
                          attrs: {
                            'data-slot': 'code-block-title',
                          },
                          children: [
                            'Import the stylesheet from the entry module',
                            ' — ',
                            'typescript',
                          ],
                        },
                      ],
                    },
                    {
                      tag: 'button',
                      className:
                        "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3 text-muted-foreground",
                      attrs: {
                        'data-slot': 'button',
                        'data-state': 'idle',
                        'aria-label': 'Copy code',
                        'data-variant': 'ghost',
                        'data-size': 'icon-xs',
                        type: 'button',
                        tabindex: '0',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: '',
                          attrs: {
                            'data-slot': 'button-content',
                          },
                          children: [
                            {
                              tag: 'img',
                              className: 'lucide lucide-copy',
                              attrs: {
                                src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                alt: '',
                                width: '12',
                                height: '12',
                                'aria-hidden': 'true',
                              },
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  tag: 'div',
                  className: 'overflow-auto',
                  attrs: {
                    'data-slot': 'code-block-scroll-container',
                    role: 'group',
                    'aria-label': 'typescript',
                    tabindex: '0',
                  },
                  children: [
                    {
                      tag: 'div',
                      className: 'flex min-w-fit -mt-2',
                      attrs: {},
                      children: [
                        {
                          tag: 'code',
                          className:
                            'block flex-1 py-3 px-4 m-0 font-mono text-foreground [tab-size:2] text-sm whitespace-pre',
                          attrs: {
                            'data-slot': 'code-block-code',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'comment',
                                      },
                                      children: ['// src/entry.ts'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'./styles.css'"],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                    ' start ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['from'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'./app/main'"],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['​'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['start'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'configure-the-cli',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Configure the CLI'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Add a ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['components.json'],
                },
                ' at your app root so the CLI knows where to write files and how to resolve imports. Set ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['tsx'],
                },
                ' to ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['true'],
                },
                ' because the CLI uses that flag for TypeScript output; Crease UI does not use JSX or React.',
              ],
            },
            {
              tag: 'pre',
              className:
                'relative isolate flex flex-col m-0 overflow-hidden rounded-md border bg-muted',
              attrs: {
                'data-slot': 'code-block',
                'data-size': 'md',
                'data-container': 'card',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'flex items-center justify-between px-4 py-2 bg-muted sticky top-0 z-10',
                  attrs: {
                    'data-slot': 'code-block-header',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        'flex items-center flex-1 min-w-0 p-0 border-none bg-transparent text-start [font:inherit] outline-none',
                      attrs: {},
                      children: [
                        {
                          tag: 'span',
                          className:
                            'flex items-center font-mono text-xs leading-5 font-medium text-muted-foreground',
                          attrs: {
                            'data-slot': 'code-block-title',
                          },
                          children: ['components.json', ' — ', 'json'],
                        },
                      ],
                    },
                    {
                      tag: 'button',
                      className:
                        "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3 text-muted-foreground",
                      attrs: {
                        'data-slot': 'button',
                        'data-state': 'idle',
                        'aria-label': 'Copy code',
                        'data-variant': 'ghost',
                        'data-size': 'icon-xs',
                        type: 'button',
                        tabindex: '0',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: '',
                          attrs: {
                            'data-slot': 'button-content',
                          },
                          children: [
                            {
                              tag: 'img',
                              className: 'lucide lucide-copy',
                              attrs: {
                                src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                alt: '',
                                width: '12',
                                height: '12',
                                'aria-hidden': 'true',
                              },
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  tag: 'div',
                  className: 'overflow-auto',
                  attrs: {
                    'data-slot': 'code-block-scroll-container',
                    role: 'group',
                    'aria-label': 'json',
                    tabindex: '0',
                  },
                  children: [
                    {
                      tag: 'div',
                      className: 'flex min-w-fit -mt-2',
                      attrs: {},
                      children: [
                        {
                          tag: 'code',
                          className:
                            'block flex-1 py-3 px-4 m-0 font-mono text-foreground [tab-size:2] text-sm whitespace-pre',
                          attrs: {
                            'data-slot': 'code-block-code',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['{'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"$schema"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: [
                                        '"https://ui.shadcn.com/schema.json"',
                                      ],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"style"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"new-york"'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"rsc"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'constant',
                                      },
                                      children: ['false'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"tsx"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'constant',
                                      },
                                      children: ['true'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"tailwind"'],
                                    },
                                    ': {',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"config"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['""'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"css"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"src/styles.css"'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"baseColor"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"neutral"'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"cssVariables"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'constant',
                                      },
                                      children: ['true'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['  },'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"aliases"'],
                                    },
                                    ': {',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"components"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"@/components"'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"utils"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"@/lib/utils"'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"ui"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"@/ui"'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"lib"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"@/lib"'],
                                    },
                                    ',',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'property',
                                      },
                                      children: ['"hooks"'],
                                    },
                                    ': ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ['"@/hooks"'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['  }'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['}'],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'install-components',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Install components'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Tailwind items are named ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['<component>'],
                },
                '. Run the CLI from your app directory and pick only the components you need.',
              ],
            },
            {
              tag: 'pre',
              className:
                'relative isolate flex flex-col m-0 overflow-hidden rounded-md border bg-muted',
              attrs: {
                'data-slot': 'code-block',
                'data-size': 'md',
                'data-container': 'card',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'flex items-center justify-between px-4 py-2 bg-muted sticky top-0 z-10',
                  attrs: {
                    'data-slot': 'code-block-header',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        'flex items-center flex-1 min-w-0 p-0 border-none bg-transparent text-start [font:inherit] outline-none',
                      attrs: {},
                      children: [
                        {
                          tag: 'span',
                          className:
                            'flex items-center font-mono text-xs leading-5 font-medium text-muted-foreground',
                          attrs: {
                            'data-slot': 'code-block-title',
                          },
                          children: [
                            'Install the Tailwind Button and Dialog',
                            ' — ',
                            'bash',
                          ],
                        },
                      ],
                    },
                    {
                      tag: 'button',
                      className:
                        "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3 text-muted-foreground",
                      attrs: {
                        'data-slot': 'button',
                        'data-state': 'idle',
                        'aria-label': 'Copy code',
                        'data-variant': 'ghost',
                        'data-size': 'icon-xs',
                        type: 'button',
                        tabindex: '0',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: '',
                          attrs: {
                            'data-slot': 'button-content',
                          },
                          children: [
                            {
                              tag: 'img',
                              className: 'lucide lucide-copy',
                              attrs: {
                                src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                alt: '',
                                width: '12',
                                height: '12',
                                'aria-hidden': 'true',
                              },
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  tag: 'div',
                  className: 'overflow-auto',
                  attrs: {
                    'data-slot': 'code-block-scroll-container',
                    role: 'group',
                    'aria-label': 'bash',
                    tabindex: '0',
                  },
                  children: [
                    {
                      tag: 'div',
                      className: 'flex min-w-fit -mt-2',
                      attrs: {},
                      children: [
                        {
                          tag: 'code',
                          className:
                            'block flex-1 py-3 px-4 m-0 font-mono text-foreground [tab-size:2] text-sm whitespace-pre',
                          attrs: {
                            'data-slot': 'code-block-code',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    'npx --yes shadcn@latest add Potti1234/creaseui/button --yes',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    'npx --yes shadcn@latest add Potti1234/creaseui/dialog --yes',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Each item brings its registry dependencies with it. Installing Button writes these files:',
              ],
            },
            {
              tag: 'div',
              className: 'overflow-x-auto rounded-lg border',
              attrs: {},
              children: [
                {
                  tag: 'table',
                  className: 'w-full min-w-[34rem] border-collapse',
                  attrs: {},
                  children: [
                    {
                      tag: 'thead',
                      className: '',
                      attrs: {},
                      children: [
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b bg-muted/40 px-3 py-2 text-left',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-sm leading-5 font-medium text-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'label',
                                    'data-color': 'primary',
                                  },
                                  children: ['File'],
                                },
                              ],
                            },
                            {
                              tag: 'th',
                              className:
                                'border-b bg-muted/40 px-3 py-2 text-left',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-sm leading-5 font-medium text-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'label',
                                    'data-color': 'primary',
                                  },
                                  children: ['Contents'],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                    {
                      tag: 'tbody',
                      className: '',
                      attrs: {},
                      children: [
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['src/ui/button.ts'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'The Tailwind Button source: variants, sizes, and view.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['src/lib/button.ts'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Shared Button behavior used by all three renderers (button-behavior).',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['src/styles.css'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'crease-theme adds the light and dark theme variables and the @theme inline mapping.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['package.json'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Component dependencies such as class-variance-authority.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Stateless components are a single view helper. Interactive components also include their ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['Model'],
                },
                ', ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['Message'],
                },
                ', and update logic. Every component page shows its ',
                'Tailwind',
                ' install command in its Installation section.',
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'use-components',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Use components'],
            },
            {
              tag: 'h3',
              className:
                'text-foreground block text-[1.0625rem] leading-6 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '3',
                'data-color': 'primary',
              },
              children: ['Render a stateless component'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Import the installed module, pass typed props and the current HtmlBuilder, and get Html back. class accepts layout utilities such as w-full or self-end; colors, heights and other visual choices come from the variant and size props.',
              ],
            },
            {
              tag: 'pre',
              className:
                'relative isolate flex flex-col m-0 overflow-hidden rounded-md border bg-muted',
              attrs: {
                'data-slot': 'code-block',
                'data-size': 'md',
                'data-container': 'card',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'flex items-center justify-between px-4 py-2 bg-muted sticky top-0 z-10',
                  attrs: {
                    'data-slot': 'code-block-header',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        'flex items-center flex-1 min-w-0 p-0 border-none bg-transparent text-start [font:inherit] outline-none',
                      attrs: {},
                      children: [
                        {
                          tag: 'span',
                          className:
                            'flex items-center font-mono text-xs leading-5 font-medium text-muted-foreground',
                          attrs: {
                            'data-slot': 'code-block-title',
                          },
                          children: [
                            'Render a Tailwind Button in a Foldkit view',
                            ' — ',
                            'typescript',
                          ],
                        },
                      ],
                    },
                    {
                      tag: 'button',
                      className:
                        "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3 text-muted-foreground",
                      attrs: {
                        'data-slot': 'button',
                        'data-state': 'idle',
                        'aria-label': 'Copy code',
                        'data-variant': 'ghost',
                        'data-size': 'icon-xs',
                        type: 'button',
                        tabindex: '0',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: '',
                          attrs: {
                            'data-slot': 'button-content',
                          },
                          children: [
                            {
                              tag: 'img',
                              className: 'lucide lucide-copy',
                              attrs: {
                                src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                alt: '',
                                width: '12',
                                height: '12',
                                'aria-hidden': 'true',
                              },
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  tag: 'div',
                  className: 'overflow-auto',
                  attrs: {
                    'data-slot': 'code-block-scroll-container',
                    role: 'group',
                    'aria-label': 'typescript',
                    tabindex: '0',
                  },
                  children: [
                    {
                      tag: 'div',
                      className: 'flex min-w-fit -mt-2',
                      attrs: {},
                      children: [
                        {
                          tag: 'code',
                          className:
                            'block flex-1 py-3 px-4 m-0 font-mono text-foreground [tab-size:2] text-sm whitespace-pre',
                          attrs: {
                            'data-slot': 'code-block-code',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['type'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['Html'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['HtmlBuilder'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['from'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'foldkit/html'"],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                    ' m ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['from'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'foldkit/message'"],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['​'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['import'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: ['*'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['as'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['Button'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['from'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'@/ui/button'"],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['​'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['const'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['Saved'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: ['='],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['m'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'Saved'"],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['type'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['Message'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: ['='],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['ReturnType'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: ['<'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['typeof'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['Saved'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: ['>'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['​'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['export'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['const'],
                                    },
                                    ' view ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: ['='],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    'h',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['HtmlBuilder'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: ['<'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['Message'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: ['>'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['Html'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: ['=>'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-5',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'type',
                                      },
                                      children: ['Button'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['.'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['button'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                    ' children',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['['],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'Save changes'"],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [']'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                    ' onClick',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['Saved'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: ['class'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'operator',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-2',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'string',
                                      },
                                      children: ["'w-full'"],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '    h',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'h3',
              className:
                'text-foreground block text-[1.0625rem] leading-6 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '3',
                'data-color': 'primary',
              },
              children: ['Compose a stateful component'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'For a dialog, menu, calendar, or other stateful component, keep its ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['Model'],
                },
                ' in the parent model. Wrap its ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['Message'],
                },
                ' in your app message union, delegate messages to the component update function, map returned commands back to your app, and embed its view with ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['h.submodel'],
                },
                '. Keep durable values in the parent and pass them to the component as controlled props.',
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'agent-history',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Agent & history'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Let an in-app agent help without handing it your component state. Describe the controls as data, validate a plan with Agent, and map RunStep back to your own Messages. Observe selects changes; History records them and emits Apply when you seek or undo a source.',
              ],
            },
            {
              tag: 'div',
              className: '',
              attrs: {
                'data-testid': 'behavior-demo',
                id: 'observe-behavior-demo',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'group/card bg-card text-card-foreground flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl border py-(--card-spacing) text-sm shadow-sm [--card-spacing:--spacing(6)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(4)] *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl',
                  attrs: {
                    'data-slot': 'card',
                    'data-size': 'default',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        '@container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)',
                      attrs: {
                        'data-slot': 'card-header',
                      },
                      children: [
                        {
                          tag: 'h3',
                          className:
                            'text-base leading-normal font-medium group-data-[size=sm]/card:text-sm',
                          attrs: {
                            'data-slot': 'card-title',
                          },
                          children: ['A little help. Your permission.'],
                        },
                        {
                          tag: 'div',
                          className: 'text-muted-foreground text-sm',
                          attrs: {
                            'data-slot': 'card-description',
                          },
                          children: [
                            'An agent can edit these settings. Publishing still needs you.',
                          ],
                        },
                      ],
                    },
                    {
                      tag: 'div',
                      className: 'flex flex-col gap-3 px-(--card-spacing)',
                      attrs: {
                        'data-slot': 'card-content',
                      },
                      children: [
                        {
                          tag: 'div',
                          className: 'flex flex-col gap-6',
                          attrs: {
                            'data-slot': 'stack',
                            'data-direction': 'vertical',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: '',
                              attrs: {
                                'data-observe-ref': 'region',
                              },
                              children: [
                                {
                                  tag: 'div',
                                  className: 'grid gap-2',
                                  attrs: {
                                    'data-slot': 'input-field',
                                    'data-state': 'valid',
                                  },
                                  children: [
                                    {
                                      tag: 'label',
                                      className:
                                        'flex items-center gap-2 text-sm leading-none font-medium select-none',
                                      attrs: {
                                        'data-slot': 'input-label',
                                      },
                                      children: ['Region'],
                                    },
                                    {
                                      tag: 'input',
                                      className:
                                        'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-8 w-full min-w-0 rounded-md border bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
                                      attrs: {
                                        'data-slot': 'input',
                                        id: 'behavior-region',
                                        type: 'text',
                                        value: 'London',
                                      },
                                      children: [],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: '',
                              attrs: {
                                'data-observe-ref': 'public',
                              },
                              children: [
                                {
                                  tag: 'div',
                                  className: 'flex items-start gap-2',
                                  attrs: {
                                    'data-slot': 'switch-field',
                                  },
                                  children: [
                                    {
                                      tag: 'button',
                                      className:
                                        'peer group inline-flex shrink-0 items-center rounded-full border border-transparent bg-input shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[checked]:bg-primary dark:bg-input/80 dark:data-[checked]:bg-primary',
                                      attrs: {
                                        role: 'switch',
                                        'data-slot': 'switch',
                                        'data-size': 'default',
                                        id: 'behavior-public-control',
                                        tabindex: '0',
                                        type: 'button',
                                      },
                                      children: [
                                        {
                                          tag: 'span',
                                          className:
                                            'pointer-events-none block translate-x-0 rounded-full bg-background ring-0 transition-transform group-data-[size=default]:size-4 group-data-[size=sm]:size-3 dark:bg-foreground dark:group-data-[checked]:bg-primary-foreground',
                                          attrs: {
                                            'data-slot': 'switch-thumb',
                                          },
                                          children: [],
                                        },
                                      ],
                                    },
                                    {
                                      tag: 'div',
                                      className: 'grid gap-1.5',
                                      attrs: {},
                                      children: [
                                        {
                                          tag: 'label',
                                          className:
                                            'text-sm leading-none font-medium select-none peer-data-[disabled]:cursor-not-allowed peer-data-[disabled]:opacity-50',
                                          attrs: {
                                            id: 'behavior-public-label',
                                          },
                                          children: ['Public'],
                                        },
                                        {
                                          tag: 'p',
                                          className:
                                            'text-muted-foreground text-sm',
                                          attrs: {
                                            id: 'behavior-public-description',
                                          },
                                          children: [
                                            'Let anyone discover this workspace.',
                                          ],
                                        },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'flex flex-row gap-2 flex-wrap',
                              attrs: {
                                'data-slot': 'stack',
                                'data-direction': 'horizontal',
                              },
                              children: [
                                {
                                  tag: 'button',
                                  className:
                                    "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-primary text-primary-foreground hover:bg-primary/80 h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
                                  attrs: {
                                    'data-slot': 'button',
                                    'data-state': 'idle',
                                    'data-variant': 'default',
                                    'data-size': 'sm',
                                    type: 'button',
                                    tabindex: '0',
                                  },
                                  children: [
                                    {
                                      tag: 'span',
                                      className: '',
                                      attrs: {
                                        'data-slot': 'button-content',
                                      },
                                      children: ['Run agent'],
                                    },
                                  ],
                                },
                                {
                                  tag: 'button',
                                  className:
                                    "group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
                                  attrs: {
                                    'data-slot': 'button',
                                    'data-state': 'idle',
                                    'data-variant': 'outline',
                                    'data-size': 'sm',
                                    type: 'button',
                                    tabindex: '0',
                                  },
                                  children: [
                                    {
                                      tag: 'span',
                                      className: '',
                                      attrs: {
                                        'data-slot': 'button-content',
                                      },
                                      children: ['Preview Berlin'],
                                    },
                                  ],
                                },
                                {
                                  tag: 'button',
                                  className:
                                    "group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
                                  attrs: {
                                    'data-disabled': '',
                                    'data-slot': 'button',
                                    'data-state': 'idle',
                                    'data-variant': 'outline',
                                    'data-size': 'sm',
                                    type: 'button',
                                    tabindex: '0',
                                    disabled: '',
                                  },
                                  children: [
                                    {
                                      tag: 'span',
                                      className: '',
                                      attrs: {
                                        'data-slot': 'button-content',
                                      },
                                      children: ['Undo agent'],
                                    },
                                  ],
                                },
                                {
                                  tag: 'button',
                                  className:
                                    "group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
                                  attrs: {
                                    'data-disabled': '',
                                    'data-slot': 'button',
                                    'data-state': 'idle',
                                    'data-variant': 'outline',
                                    'data-size': 'sm',
                                    type: 'button',
                                    tabindex: '0',
                                    disabled: '',
                                  },
                                  children: [
                                    {
                                      tag: 'span',
                                      className: '',
                                      attrs: {
                                        'data-slot': 'button-content',
                                      },
                                      children: ['Back'],
                                    },
                                  ],
                                },
                                {
                                  tag: 'button',
                                  className:
                                    "group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
                                  attrs: {
                                    'data-disabled': '',
                                    'data-slot': 'button',
                                    'data-state': 'idle',
                                    'data-variant': 'outline',
                                    'data-size': 'sm',
                                    type: 'button',
                                    tabindex: '0',
                                    disabled: '',
                                  },
                                  children: [
                                    {
                                      tag: 'span',
                                      className: '',
                                      attrs: {
                                        'data-slot': 'button-content',
                                      },
                                      children: ['Forward'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: '',
                              attrs: {
                                role: 'status',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground inline',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Ready to run'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'flex flex-col gap-3',
                              attrs: {
                                'data-slot': 'stack',
                                'data-direction': 'vertical',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-foreground inline',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'primary',
                                  },
                                  children: ['History · 0 / 0'],
                                },
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground inline',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'No changes yet. Try the agent, or edit a setting yourself.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Try Run agent, then approve publishing. Undo agent restores only agent edits; your own changes stay. Back and Forward seek through the same history. Secret controls redact both their values and previous values and cannot be restored.',
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'For development-time inspection, keep Foldkit DevTools and its Schema-typed MCP bridge. These behaviors are for the user-facing experience: confirmation, redaction and per-control history.',
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'next-steps',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Next steps'],
            },
            {
              tag: 'ul',
              className:
                'space-y-2 pl-5 text-sm leading-7 text-muted-foreground [&>li]:list-disc',
              attrs: {},
              children: [
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'span',
                      className:
                        '[font:inherit] leading-inherit text-inherit block',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'inherit',
                        'data-color': 'inherit',
                      },
                      children: [
                        {
                          tag: 'a',
                          className:
                            'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                          attrs: {
                            href: '/docs/components/button',
                          },
                          children: [
                            {
                              tag: 'span',
                              className:
                                'text-sm leading-5 text-inherit inline',
                              attrs: {
                                'data-slot': 'text',
                                'data-type': 'body',
                                'data-color': 'inherit',
                              },
                              children: ['Explore Button'],
                            },
                          ],
                        },
                        ' for stateless rendering and variants.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'span',
                      className:
                        '[font:inherit] leading-inherit text-inherit block',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'inherit',
                        'data-color': 'inherit',
                      },
                      children: [
                        {
                          tag: 'a',
                          className:
                            'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                          attrs: {
                            href: '/docs/components/dialog',
                          },
                          children: [
                            {
                              tag: 'span',
                              className:
                                'text-sm leading-5 text-inherit inline',
                              attrs: {
                                'data-slot': 'text',
                                'data-type': 'body',
                                'data-color': 'inherit',
                              },
                              children: ['Explore Dialog'],
                            },
                          ],
                        },
                        ' for state, messages, and parent composition.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'span',
                      className:
                        '[font:inherit] leading-inherit text-inherit block',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'inherit',
                        'data-color': 'inherit',
                      },
                      children: [
                        {
                          tag: 'a',
                          className:
                            'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                          attrs: {
                            href: '/docs/theming',
                          },
                          children: [
                            {
                              tag: 'span',
                              className:
                                'text-sm leading-5 text-inherit inline',
                              attrs: {
                                'data-slot': 'text',
                                'data-type': 'body',
                                'data-color': 'inherit',
                              },
                              children: ['Read the Theming guide'],
                            },
                          ],
                        },
                        ' to customize the Tailwind colors, radius, and dark mode.',
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  '/docs/theming': [
    {
      tag: 'div',
      className: 'mx-auto flex max-w-4xl flex-col gap-12',
      attrs: {},
      children: [
        {
          tag: 'header',
          className: '',
          attrs: {},
          children: [
            {
              tag: 'div',
              className: 'mb-4 flex flex-wrap items-center gap-2',
              attrs: {
                'aria-label': 'Breadcrumb',
              },
              children: [
                {
                  tag: 'a',
                  className:
                    'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                  attrs: {
                    href: '/docs/getting-started',
                  },
                  children: [
                    {
                      tag: 'span',
                      className: 'text-sm leading-5 text-inherit inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'inherit',
                      },
                      children: ['Docs'],
                    },
                  ],
                },
                {
                  tag: 'span',
                  className: '',
                  attrs: {
                    'aria-hidden': 'true',
                  },
                  children: [
                    {
                      tag: 'span',
                      className:
                        'text-sm leading-5 text-muted-foreground inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'secondary',
                      },
                      children: ['/'],
                    },
                  ],
                },
                {
                  tag: 'span',
                  className: '',
                  attrs: {
                    'aria-current': 'page',
                  },
                  children: [
                    {
                      tag: 'span',
                      className:
                        'text-sm leading-5 text-muted-foreground inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'secondary',
                      },
                      children: ['Theming'],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'h1',
              className:
                'text-foreground block text-balance text-[2.1875rem] leading-[2.75rem] font-normal',
              attrs: {
                'data-slot': 'heading',
                'data-level': '1',
                'data-color': 'primary',
              },
              children: ['Theming'],
            },
            {
              tag: 'div',
              className: 'mt-4 max-w-[70ch]',
              attrs: {},
              children: [
                {
                  tag: 'p',
                  className: 'text-xl text-muted-foreground',
                  attrs: {
                    'data-slot': 'typography-lead',
                  },
                  children: [
                    'Customize the Tailwind components through the shared semantic theme tokens.',
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'theme-contract',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Theme tokens'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'This theming guide is for the Tailwind renderer. The ',
                {
                  tag: 'a',
                  className:
                    'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                  attrs: {
                    target: '_blank',
                    rel: 'noreferrer',
                    href: 'https://stylex.creaseui.com/docs/theming',
                  },
                  children: [
                    {
                      tag: 'span',
                      className: 'text-sm leading-5 text-inherit inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'inherit',
                      },
                      children: ['StyleX theming guide'],
                    },
                  ],
                },
                ' and ',
                {
                  tag: 'a',
                  className:
                    'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                  attrs: {
                    target: '_blank',
                    rel: 'noreferrer',
                    href: 'https://pleat.creaseui.com/docs/theming',
                  },
                  children: [
                    {
                      tag: 'span',
                      className: 'text-sm leading-5 text-inherit inline',
                      attrs: {
                        'data-slot': 'text',
                        'data-type': 'body',
                        'data-color': 'inherit',
                      },
                      children: ['Pleat theming guide'],
                    },
                  ],
                },
                ' cover the other renderers. Every component exists in all three with the same props and behavior.',
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Crease UI styles components with semantic CSS variables. One palette updates buttons, inputs, overlays, charts, and sidebars together, while components keep their behavior and layout.',
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Tailwind registry components depend on ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['crease-theme'],
                },
                '. The CLI writes its light and dark values into the stylesheet named by ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['tailwind.css'],
                },
                ' in ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['components.json'],
                },
                ' and maps them to Tailwind utilities.',
              ],
            },
            {
              tag: 'div',
              className: 'overflow-x-auto rounded-lg border',
              attrs: {},
              children: [
                {
                  tag: 'table',
                  className: 'w-full min-w-[34rem] border-collapse',
                  attrs: {},
                  children: [
                    {
                      tag: 'thead',
                      className: '',
                      attrs: {},
                      children: [
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b bg-muted/40 px-3 py-2 text-left',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-sm leading-5 font-medium text-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'label',
                                    'data-color': 'primary',
                                  },
                                  children: ['Token'],
                                },
                              ],
                            },
                            {
                              tag: 'th',
                              className:
                                'border-b bg-muted/40 px-3 py-2 text-left',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-sm leading-5 font-medium text-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'label',
                                    'data-color': 'primary',
                                  },
                                  children: ['Purpose'],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                    {
                      tag: 'tbody',
                      className: '',
                      attrs: {},
                      children: [
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--background'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Main page and app surface.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Default text on the main surface.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--card'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Card surface.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--card-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Text on cards.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--popover'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Menus, popovers, and other floating surfaces.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--popover-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Text on floating surfaces.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--primary'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Primary actions and selected states.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--primary-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Text and icons on primary surfaces.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--secondary'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Secondary action surfaces.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--secondary-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Text on secondary surfaces.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--muted'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Quiet surfaces such as placeholders and code panels.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--muted-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Supporting text and low emphasis labels.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--accent'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Hover and highlighted surfaces.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--accent-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Text on accent surfaces.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--destructive'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Destructive actions and error emphasis.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--border'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Dividers and default component borders.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--input'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Form control borders and input surfaces.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--ring'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Keyboard focus rings.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--chart-1'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['First chart series.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--chart-2'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Second chart series.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--chart-3'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Third chart series.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--chart-4'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Fourth chart series.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--chart-5'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Fifth chart series.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--sidebar'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Sidebar surface.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--sidebar-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Default sidebar text and icons.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--sidebar-primary'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Primary actions inside a sidebar.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--sidebar-primary-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Text and icons on sidebar primary.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--sidebar-accent'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Hover and selected surfaces in a sidebar.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--sidebar-accent-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Text on sidebar accent surfaces.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--sidebar-border'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Sidebar dividers and component borders.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--sidebar-ring'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Keyboard focus rings inside a sidebar.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--radius'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Base corner radius used to derive component radii.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'h3',
              className:
                'text-foreground block text-[1.0625rem] leading-6 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '3',
                'data-color': 'primary',
              },
              children: ['Tailwind utility tokens'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'The @theme inline block publishes color aliases, the sans-serif font token, and four radius utilities. They are generated from the variables above and power classes such as bg-background or rounded-lg.',
              ],
            },
            {
              tag: 'div',
              className: 'overflow-x-auto rounded-lg border',
              attrs: {},
              children: [
                {
                  tag: 'table',
                  className: 'w-full min-w-[34rem] border-collapse',
                  attrs: {},
                  children: [
                    {
                      tag: 'thead',
                      className: '',
                      attrs: {},
                      children: [
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b bg-muted/40 px-3 py-2 text-left',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-sm leading-5 font-medium text-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'label',
                                    'data-color': 'primary',
                                  },
                                  children: ['Token'],
                                },
                              ],
                            },
                            {
                              tag: 'th',
                              className:
                                'border-b bg-muted/40 px-3 py-2 text-left',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-sm leading-5 font-medium text-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'label',
                                    'data-color': 'primary',
                                  },
                                  children: ['Purpose'],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                    {
                      tag: 'tbody',
                      className: '',
                      attrs: {},
                      children: [
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--font-sans'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Sans-serif font stack used by the font-sans utility.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-background'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --background for background utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --foreground for text utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-card'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --card for card surface utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-card-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --card-foreground for card text utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-popover'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --popover for popover surface utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-popover-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --popover-foreground for popover text utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-primary'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --primary for primary surface utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-primary-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --primary-foreground for primary text utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-secondary'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --secondary for secondary surface utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-secondary-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --secondary-foreground for secondary text utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-muted'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --muted for muted surface utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-muted-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --muted-foreground for supporting text utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-accent'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --accent for highlighted surface utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-accent-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --accent-foreground for highlighted text utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-destructive'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --destructive for destructive utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-border'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --border; this also powers border-border.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-input'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --input for form control utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-ring'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --ring for focus ring utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-chart-1'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --chart-1 for the first chart series.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-chart-2'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --chart-2 for the second chart series.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-chart-3'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --chart-3 for the third chart series.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-chart-4'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --chart-4 for the fourth chart series.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-chart-5'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --chart-5 for the fifth chart series.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-sidebar'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --sidebar for sidebar surface utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-sidebar-foreground'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --sidebar-foreground for sidebar text utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-sidebar-primary'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --sidebar-primary for sidebar primary surfaces.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: [
                                    '--color-sidebar-primary-foreground',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --sidebar-primary-foreground for sidebar primary text.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-sidebar-accent'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --sidebar-accent for sidebar highlighted surfaces.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: [
                                    '--color-sidebar-accent-foreground',
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --sidebar-accent-foreground for sidebar highlighted text.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-sidebar-border'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --sidebar-border for sidebar border utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--color-sidebar-ring'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: [
                                    'Maps to --sidebar-ring for sidebar focus ring utilities.',
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--radius-sm'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Uses calc(var(--radius) - 4px).'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--radius-md'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Uses calc(var(--radius) - 2px).'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--radius-lg'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Uses --radius directly.'],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tag: 'tr',
                          className: '',
                          attrs: {},
                          children: [
                            {
                              tag: 'th',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0 whitespace-nowrap',
                              attrs: {},
                              children: [
                                {
                                  tag: 'code',
                                  className:
                                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                                  attrs: {
                                    'data-slot': 'code',
                                    'data-color': 'primary',
                                  },
                                  children: ['--radius-xl'],
                                },
                              ],
                            },
                            {
                              tag: 'td',
                              className:
                                'border-b px-3 py-2 text-left align-top last:border-b-0',
                              attrs: {},
                              children: [
                                {
                                  tag: 'span',
                                  className:
                                    'text-xs leading-5 text-muted-foreground block',
                                  attrs: {
                                    'data-slot': 'text',
                                    'data-type': 'supporting',
                                    'data-color': 'secondary',
                                  },
                                  children: ['Uses calc(var(--radius) + 4px).'],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'change-the-theme',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Change the theme'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Edit the ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: [':root'],
                },
                ' and ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['.dark'],
                },
                ' values in the stylesheet selected by ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['components.json'],
                },
                '. Keep the generated ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['@theme inline'],
                },
                ' mapping: it makes the variables available as utilities such as ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['bg-background'],
                },
                ', ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['text-foreground'],
                },
                ', and ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['rounded-lg'],
                },
                '.',
              ],
            },
            {
              tag: 'pre',
              className:
                'relative isolate flex flex-col m-0 overflow-hidden rounded-md border bg-muted',
              attrs: {
                'data-slot': 'code-block',
                'data-size': 'md',
                'data-container': 'card',
              },
              children: [
                {
                  tag: 'div',
                  className:
                    'flex items-center justify-between px-4 py-2 bg-muted sticky top-0 z-10',
                  attrs: {
                    'data-slot': 'code-block-header',
                  },
                  children: [
                    {
                      tag: 'div',
                      className:
                        'flex items-center flex-1 min-w-0 p-0 border-none bg-transparent text-start [font:inherit] outline-none',
                      attrs: {},
                      children: [
                        {
                          tag: 'span',
                          className:
                            'flex items-center font-mono text-xs leading-5 font-medium text-muted-foreground',
                          attrs: {
                            'data-slot': 'code-block-title',
                          },
                          children: [
                            'Override primary colors and radius for light and dark mode',
                            ' — ',
                            'css',
                          ],
                        },
                      ],
                    },
                    {
                      tag: 'button',
                      className:
                        "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3 text-muted-foreground",
                      attrs: {
                        'data-slot': 'button',
                        'data-state': 'idle',
                        'aria-label': 'Copy code',
                        'data-variant': 'ghost',
                        'data-size': 'icon-xs',
                        type: 'button',
                        tabindex: '0',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: '',
                          attrs: {
                            'data-slot': 'button-content',
                          },
                          children: [
                            {
                              tag: 'img',
                              className: 'lucide lucide-copy',
                              attrs: {
                                src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                alt: '',
                                width: '12',
                                height: '12',
                                'aria-hidden': 'true',
                              },
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  tag: 'div',
                  className: 'overflow-auto',
                  attrs: {
                    'data-slot': 'code-block-scroll-container',
                    role: 'group',
                    'aria-label': 'css',
                    tabindex: '0',
                  },
                  children: [
                    {
                      tag: 'div',
                      className: 'flex min-w-fit -mt-2',
                      attrs: {},
                      children: [
                        {
                          tag: 'code',
                          className:
                            'block flex-1 py-3 px-4 m-0 font-mono text-foreground [tab-size:2] text-sm whitespace-pre',
                          attrs: {
                            'data-slot': 'code-block-code',
                          },
                          children: [
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'keyword',
                                      },
                                      children: [':root'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [','],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-destructive',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'tag',
                                      },
                                      children: ['.light'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  --background',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['oklch'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.99'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.01'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['200'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  --foreground',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['oklch'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.2'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.03'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['250'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  --primary',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['oklch'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.55'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.18'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['205'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  --primary-foreground',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['oklch'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.99'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.01'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['200'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  --radius',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.75rem'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: ['​'],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-destructive',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'tag',
                                      },
                                      children: ['.dark'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['{'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  --background',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['oklch'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.16'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.02'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['250'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  --foreground',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['oklch'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.96'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.01'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['200'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  --primary',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['oklch'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.72'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.13'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['190'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    '  --primary-foreground',
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [':'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-3',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'function',
                                      },
                                      children: ['oklch'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['('],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.16'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['0.02'],
                                    },
                                    ' ',
                                    {
                                      tag: 'span',
                                      className: 'text-chart-4',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'number',
                                      },
                                      children: ['250'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [')'],
                                    },
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: [';'],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              tag: 'div',
                              className: 'leading-[1.4286]',
                              attrs: {
                                'data-slot': 'code-block-line',
                              },
                              children: [
                                {
                                  tag: 'span',
                                  className: 'min-w-0',
                                  attrs: {},
                                  children: [
                                    {
                                      tag: 'span',
                                      className: 'text-muted-foreground',
                                      attrs: {
                                        'data-slot': 'code-token',
                                        'data-type': 'punctuation',
                                      },
                                      children: ['}'],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'The example changes the page surface, foreground, primary color, and radius and keeps the rest of the default palette. Set every variable you change in both blocks so the theme stays legible in light and dark mode.',
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'dark-mode',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Dark mode'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Add or remove the ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['.dark'],
                },
                ' class on the document root or on an ancestor of the themed components. ',
                'Existing utility classes then resolve against the active variable block.',
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'component-customization',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Component customization'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Use semantic tokens for changes that should apply across the app, and a component’s documented ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['variant'],
                },
                ' and ',
                {
                  tag: 'code',
                  className:
                    'font-mono text-sm leading-[inherit] bg-muted px-1 py-0 rounded-[4px] break-words text-foreground',
                  attrs: {
                    'data-slot': 'code',
                    'data-color': 'primary',
                  },
                  children: ['size'],
                },
                ' for supported visual choices. ',
                'The class prop accepts parent-layout utilities only.',
              ],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'For anything beyond that, edit the installed source: it is your code, and the component pages document its exports.',
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'theme-builder',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Create a theme preset'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'The Create page lets you adjust the color palette, chart colors, radius, typography, and sidebar treatment together. Copy its registry JSON to keep the preset reproducible, or copy the generated CSS variables into your stylesheet.',
              ],
            },
            {
              tag: 'a',
              className:
                'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
              attrs: {
                href: '/create',
              },
              children: [
                {
                  tag: 'span',
                  className: 'text-sm leading-5 text-inherit inline',
                  attrs: {
                    'data-slot': 'text',
                    'data-type': 'body',
                    'data-color': 'inherit',
                  },
                  children: ['Open the theme builder'],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  '/docs/lint': [
    {
      tag: 'div',
      className: 'mx-auto flex max-w-4xl flex-col gap-12',
      attrs: {},
      children: [
        {
          tag: 'header',
          className: '',
          attrs: {},
          children: [
            {
              tag: 'h1',
              className:
                'text-foreground block text-[2.1875rem] leading-[2.75rem] font-normal',
              attrs: {
                'data-slot': 'heading',
                'data-level': '1',
                'data-color': 'primary',
              },
              children: ['Lint rules'],
            },
            {
              tag: 'div',
              className: 'mt-4 max-w-[70ch]',
              attrs: {},
              children: [
                {
                  tag: 'p',
                  className: 'text-xl text-muted-foreground',
                  attrs: {
                    'data-slot': 'typography-lead',
                  },
                  children: [
                    'Every rule Crease UI adds, with the bad UI pattern it catches, the diagnostic it reports and the pattern to use instead.',
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'application',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Application rules'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Strict rules for app views (crease-default-v1): build UI only from installed Crease components.',
              ],
            },
            {
              tag: 'ul',
              className:
                'space-y-2 pl-5 text-sm leading-7 text-muted-foreground [&>li]:list-disc',
              attrs: {},
              children: [
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-raw-controls',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No raw controls'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Native buttons, inputs and selects built with h.* instead of the installed control.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-raw-composition',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No raw composition'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Raw layout, headings, text, links, lists and tables in application views.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-unapproved-renderer',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No unapproved renderer'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Headless @foldkit/ui views, implementation-only exports and other render libraries.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-application-styles',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No application styles'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'h.Class, h.Style, class helpers, renderer authoring APIs and DOM style mutation in app code.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/component-contract',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Component contract'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Visual class overrides, height/size overrides, unknown variants and non-placement layoutStyle.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-unverifiable-ui',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No unverifiable UI'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'UI the type checker cannot verify: computed builders, casts, untyped linting.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/form-association',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Form association'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        "A Button's form: reference names a Form id its own view never renders.",
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-native-glyphs',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No native glyphs'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Native arrow, symbol and emoji characters in UI text — use the Icon component instead.',
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'component-authoring',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Component-author rules'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Rules for the design-system source itself: keep component styling static, tokenized and inside named variants.',
              ],
            },
            {
              tag: 'ul',
              className:
                'space-y-2 pl-5 text-sm leading-7 text-muted-foreground [&>li]:list-disc',
              attrs: {},
              children: [
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-component-restyle',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No component restyle'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Appearance passed into a component instead of a named variant.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/require-static-class',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Require static class'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Class values that lint cannot fully inspect.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-foldkit-inline-style',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No Foldkit inline style'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'h.Style inline styles that bypass static styling.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/stylex-component-contract',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['StyleX component contract'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'StyleX components called with styles outside their layout contract.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-stylex-escape',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No StyleX escape'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: ['Raw StyleX APIs outside reviewed adapters.'],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/pleat-prop-limits',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Pleat prop limits'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Raw Pleat property values instead of semantic tokens.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/prefer-composition-primitives',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Prefer composition primitives'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Hand-written layout instead of the closed Crease composition vocabulary.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-raw-colors',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No raw colors'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Hard-coded colors instead of theme tokens (shadcn/no-raw-colors).',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/no-arbitrary-values',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No arbitrary values'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Arbitrary Tailwind values instead of the scale (shadcn/no-arbitrary-values).',
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'defensive',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['Defensive CSS'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Styles that break on touch devices, overflow, slow networks or missing content — the defensivecss.dev tips, as lint rules.',
              ],
            },
            {
              tag: 'ul',
              className:
                'space-y-2 pl-5 text-sm leading-7 text-muted-foreground [&>li]:list-disc',
              attrs: {},
              children: [
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-prefer-overflow-auto',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Prefer overflow: auto'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'overflow: scroll forces disabled scrollbars when nothing overflows.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-no-space-between-wrap',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['No justify-between + flex-wrap'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Wrapped rows lose spacing control with justify-between; use gap.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-auto-fill-not-fit',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['auto-fill, not auto-fit'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'repeat(auto-fit, minmax(…)) collapses empty tracks and stretches items.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-hover-media',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Guard :hover with media query'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Raw :hover sticks after taps on touch devices; wrap it in @media (hover: hover).',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-bg-image-fallback',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Background-image fallback color'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'A url() background without a fallback color leaves content unstyled while it loads.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-background-repeat',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Explicit background-repeat'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'url() backgrounds tile by default unless background-repeat says otherwise.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-css-var-fallback',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Fallback for custom properties'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'var(--x) without a fallback resolves to nothing when --x is undefined.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-scrollbar-gutter',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Stable scrollbar gutter'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Page roots that scroll without scrollbar-gutter shift the layout when the bar appears.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-flex-min-size',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Flex children need min-size 0'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Truncating children cannot shrink below content size without min-w-0/min-h-0.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-image-object-fit',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Sized images need object-fit'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'An image with fixed width/height distorts or crops badly without object-fit.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-input-font-size',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Input font-size ≥ 16px'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Smaller text on form controls triggers iOS Safari auto-zoom on focus.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-sticky-grid-align',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Sticky needs alignment in grids'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Grid stretch keeps a sticky child at full height so it never sticks.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-overscroll-contain',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Overscroll containment in overlays'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Scrollable overlay regions leak wheel/touch scroll to the page behind.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/defensive-prefer-min-size',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Prefer min-size over fixed size'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Fixed h-[Npx]/w-[Npx] clips overflowing content; min-* lets it grow.',
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          tag: 'section',
          className: 'flex scroll-mt-24 flex-col gap-4',
          attrs: {
            id: 'cli',
          },
          children: [
            {
              tag: 'h2',
              className:
                'text-foreground block text-xl leading-7 font-semibold',
              attrs: {
                'data-slot': 'heading',
                'data-level': '2',
                'data-color': 'primary',
              },
              children: ['CLI checks'],
            },
            {
              tag: 'p',
              className: 'text-sm text-muted-foreground',
              attrs: {
                'data-slot': 'typography-muted',
              },
              children: [
                'Project checks run by creaseui-lint: global CSS, theme grammar, coverage and lint scope.',
              ],
            },
            {
              tag: 'ul',
              className:
                'space-y-2 pl-5 text-sm leading-7 text-muted-foreground [&>li]:list-disc',
              attrs: {},
              children: [
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/css',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Global CSS policy'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Component styling in global stylesheets, including @layer, @media and nesting.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/theme',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Theme grammar'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Invalid theme values and component variables no stylesheet defines.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/doctor',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Doctor coverage'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Ignored files, unregistered components and undeclared foundations.',
                      ],
                    },
                  ],
                },
                {
                  tag: 'li',
                  className: '',
                  attrs: {},
                  children: [
                    {
                      tag: 'a',
                      className:
                        'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground',
                      attrs: {
                        href: '/docs/lint/scope',
                      },
                      children: [
                        {
                          tag: 'span',
                          className: 'text-sm leading-5 text-inherit block',
                          attrs: {
                            'data-slot': 'text',
                            'data-type': 'body',
                            'data-color': 'inherit',
                          },
                          children: ['Lint scope baseline'],
                        },
                      ],
                    },
                    {
                      tag: 'p',
                      className: 'text-sm text-muted-foreground',
                      attrs: {
                        'data-slot': 'typography-muted',
                      },
                      children: [
                        'Feature changes that loosen ownership records, ignores or lint scripts.',
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
