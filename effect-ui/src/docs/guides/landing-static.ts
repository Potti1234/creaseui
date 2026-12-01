// Generated from the Foldkit landing initial render. Do not edit manually.
import type { SerializedNode } from './tutorial-static'

export const landingDom: readonly SerializedNode[] = [
  {
    tag: 'section',
    className:
      'mx-auto grid w-full max-w-[1200px] items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24',
    attrs: {},
    children: [
      {
        tag: 'div',
        className: 'flex flex-col items-start gap-6',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex items-center gap-3',
            attrs: {},
            children: [
              {
                tag: 'img',
                className: 'size-10 rounded-[9px]',
                attrs: {
                  src: '/favicon.svg',
                  alt: 'Crease',
                },
                children: [],
              },
              {
                tag: 'span',
                className: 'text-lg font-semibold tracking-tight',
                attrs: {},
                children: [
                  'crease',
                  {
                    tag: 'span',
                    className: 'text-[oklch(0.62_0.15_145)]',
                    attrs: {},
                    children: ['/'],
                  },
                  'ui',
                ],
              },
            ],
          },
          {
            tag: 'h1',
            className:
              'text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl',
            attrs: {},
            children: ['Beautiful components for Effect UI.'],
          },
          {
            tag: 'p',
            className: 'text-muted-foreground max-w-md text-lg text-balance',
            attrs: {},
            children: [
              'The shadcn/ui design language, rebuilt on Effect UI. Copy the code, own the code, ship.',
            ],
          },
          {
            tag: 'div',
            className: 'flex flex-wrap items-center gap-3',
            attrs: {},
            children: [
              {
                tag: 'a',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-primary text-primary-foreground hover:bg-primary/80 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
                attrs: {
                  'data-slot': 'button',
                  'data-variant': 'default',
                  'data-size': 'default',
                  href: '/create',
                },
                children: [
                  {
                    tag: 'span',
                    className: '',
                    attrs: {
                      'data-slot': 'button-content',
                    },
                    children: ['Get Started'],
                  },
                ],
              },
              {
                tag: 'a',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
                attrs: {
                  'data-slot': 'button',
                  'data-variant': 'outline',
                  'data-size': 'default',
                  href: '/docs/components/accordion',
                },
                children: [
                  {
                    tag: 'span',
                    className: '',
                    attrs: {
                      'data-slot': 'button-content',
                    },
                    children: ['Browse Components'],
                  },
                ],
              },
            ],
          },
          {
            tag: 'p',
            className: 'text-muted-foreground text-xs',
            attrs: {},
            children: [
              'MIT licensed · Built on Effect UI · Works with any shadcn theme',
            ],
          },
        ],
      },
      {
        tag: 'div',
        className: 'grid w-full max-w-xl gap-4',
        attrs: {},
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
                    children: ['Revenue'],
                  },
                  {
                    tag: 'div',
                    className: 'text-muted-foreground text-sm',
                    attrs: {
                      'data-slot': 'card-description',
                    },
                    children: ['+18.2% from last quarter'],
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
                    className:
                      'h-32 w-full [&>[data-slot=echart]]:h-full [&>[data-slot=echart]]:aspect-auto',
                    attrs: {
                      'data-slot': 'echart-region',
                    },
                    children: [
                      {
                        tag: 'div',
                        className: 'aspect-video w-full',
                        attrs: {
                          'data-slot': 'echart',
                          role: 'img',
                          'aria-label': 'Revenue trend for the last 6 months',
                        },
                        children: [
                          {
                            tag: 'div',
                            className: '',
                            attrs: {},
                            children: [
                              {
                                tag: 'img',
                                className: '',
                                attrs: {
                                  src: 'data:image/png;base64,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',
                                  alt: '',
                                  width: '494',
                                  height: '128',
                                },
                                children: [],
                              },
                            ],
                          },
                          {
                            tag: 'div',
                            className: '',
                            attrs: {},
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'div',
                        className: 'sr-only',
                        attrs: {
                          'data-slot': 'echart-accessible-alternative',
                        },
                        children: [
                          {
                            tag: 'p',
                            className: '',
                            attrs: {},
                            children: ['Revenue trend for the last 6 months'],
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
            tag: 'div',
            className: 'grid grid-cols-[1fr_auto] items-start gap-4',
            attrs: {},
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
                        children: ['Create account'],
                      },
                      {
                        tag: 'div',
                        className: 'text-muted-foreground text-sm',
                        attrs: {
                          'data-slot': 'card-description',
                        },
                        children: ['Same card. Different framework.'],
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
                            children: ['Email'],
                          },
                          {
                            tag: 'input',
                            className:
                              'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-8 w-full min-w-0 rounded-md border bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
                            attrs: {
                              'data-slot': 'input',
                              id: 'landing-demo-email',
                              type: 'text',
                              placeholder: 'm@example.com',
                              value: '',
                            },
                            children: [],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex items-center rounded-b-xl px-(--card-spacing) [.border-t]:pt-(--card-spacing)',
                    attrs: {
                      'data-slot': 'card-footer',
                    },
                    children: [
                      {
                        tag: 'div',
                        className: 'flex flex-wrap items-center gap-3',
                        attrs: {},
                        children: [
                          {
                            tag: 'button',
                            className:
                              "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
                            attrs: {
                              'data-slot': 'button',
                              'data-state': 'idle',
                              'data-variant': 'outline',
                              'data-size': 'default',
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
                                children: ['Cancel'],
                              },
                            ],
                          },
                          {
                            tag: 'button',
                            className:
                              "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-primary text-primary-foreground hover:bg-primary/80 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
                            attrs: {
                              'data-slot': 'button',
                              'data-state': 'idle',
                              'data-variant': 'default',
                              'data-size': 'default',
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
                                children: ['Continue'],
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
                tag: 'div',
                className: 'flex flex-col items-start gap-2',
                attrs: {},
                children: [
                  {
                    tag: 'span',
                    className:
                      'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! bg-primary text-primary-foreground [a]:hover:bg-primary/80',
                    attrs: {
                      'data-slot': 'badge',
                      'data-variant': 'default',
                    },
                    children: ['New'],
                  },
                  {
                    tag: 'span',
                    className:
                      'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80',
                    attrs: {
                      'data-slot': 'badge',
                      'data-variant': 'secondary',
                    },
                    children: ['Beta'],
                  },
                  {
                    tag: 'span',
                    className:
                      'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground',
                    attrs: {
                      'data-slot': 'badge',
                      'data-variant': 'outline',
                    },
                    children: ['MIT'],
                  },
                  {
                    tag: 'span',
                    className:
                      'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20',
                    attrs: {
                      'data-slot': 'badge',
                      'data-variant': 'destructive',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'text-red-700 dark:text-red-400',
                        attrs: {},
                        children: ['Deprecated'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'text-muted-foreground mt-2 flex items-center gap-1 text-xs',
                    attrs: {},
                    children: [
                      {
                        tag: 'kbd',
                        className:
                          "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none [&_svg:not([class*='size-'])]:size-3 [[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background dark:[[data-slot=tooltip-content]_&]:bg-background/10",
                        attrs: {
                          'data-slot': 'kbd',
                        },
                        children: ['⌘'],
                      },
                      {
                        tag: 'kbd',
                        className:
                          "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none [&_svg:not([class*='size-'])]:size-3 [[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background dark:[[data-slot=tooltip-content]_&]:bg-background/10",
                        attrs: {
                          'data-slot': 'kbd',
                        },
                        children: ['B'],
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
    className:
      'mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-4 py-16 md:px-8',
    attrs: {},
    children: [
      {
        tag: 'div',
        className: 'flex max-w-2xl flex-col gap-3',
        attrs: {},
        children: [
          {
            tag: 'h2',
            className:
              'text-2xl font-semibold tracking-tight text-balance sm:text-3xl',
            attrs: {},
            children: ['Spot the difference.'],
          },
          {
            tag: 'p',
            className: 'text-muted-foreground text-balance',
            attrs: {},
            children: [
              'We rebuilt the ui.shadcn.com/create preview board — all 33 cards — on Effect UI. Drag to compare the two implementations.',
            ],
          },
        ],
      },
      {
        tag: 'div',
        className:
          'relative w-full cursor-ew-resize touch-none overflow-hidden rounded-xl border shadow-sm select-none',
        attrs: {},
        children: [
          {
            tag: 'img',
            className: 'block w-full',
            attrs: {
              src: '/comparison/shadcn-board.png',
              alt: 'The original shadcn/ui create board',
            },
            children: [],
          },
          {
            tag: 'div',
            className: 'absolute inset-0',
            attrs: {},
            children: [
              {
                tag: 'img',
                className: 'block w-full',
                attrs: {
                  src: '/comparison/foldkit-board.png',
                  alt: 'The same board rebuilt with crease/ui on Effect UI',
                },
                children: [],
              },
            ],
          },
          {
            tag: 'div',
            className:
              'bg-foreground/60 pointer-events-none absolute inset-y-0 w-px',
            attrs: {},
            children: [],
          },
          {
            tag: 'span',
            className:
              'bg-background/90 text-foreground pointer-events-none absolute top-3 left-3 rounded-md border px-2 py-1 text-xs font-medium',
            attrs: {},
            children: ['crease/ui (Effect UI)'],
          },
          {
            tag: 'span',
            className:
              'bg-background/90 text-foreground pointer-events-none absolute top-3 right-3 rounded-md border px-2 py-1 text-xs font-medium',
            attrs: {},
            children: ['shadcn/ui (React)'],
          },
          {
            tag: 'input',
            className:
              'absolute inset-0 h-full w-full cursor-ew-resize opacity-0',
            attrs: {
              'aria-label': 'Comparison slider between crease/ui and shadcn/ui',
              type: 'range',
              value: '50',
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
      'data-landing-tour': '',
    },
    children: [
      {
        tag: 'link',
        className: '',
        attrs: {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&display=swap',
        },
        children: [],
      },
      {
        tag: 'section',
        className: 'mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20',
        attrs: {
          id: 'showcase',
        },
        children: [
          {
            tag: 'div',
            className: 'mb-8 flex max-w-2xl flex-col gap-3 md:mb-10',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className:
                  'text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl',
                attrs: {},
                children: ['See what you can build.'],
              },
              {
                tag: 'p',
                className:
                  'max-w-xl leading-relaxed text-pretty text-muted-foreground',
                attrs: {},
                children: [
                  'Complete interfaces made from the same components you can copy into your app. Pick one. Make yourself at home.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'relative flex min-w-0 flex-col gap-4',
            attrs: {},
            children: [
              {
                tag: 'div',
                className:
                  'group/tabs flex data-[orientation=horizontal]:flex-col min-w-0 gap-4',
                attrs: {
                  'data-slot': 'tabs',
                  'data-orientation': 'horizontal',
                },
                children: [
                  {
                    tag: 'div',
                    className:
                      'group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:h-9 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none bg-muted max-w-full',
                    attrs: {
                      role: 'tablist',
                      'aria-label': 'Application showcase',
                      'data-slot': 'tabs-list',
                      'data-variant': 'default',
                    },
                    children: [
                      {
                        tag: 'button',
                        className:
                          "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[selected]:shadow-sm group-data-[variant=line]/tabs-list:data-[selected]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent data-[selected]:bg-background data-[selected]:text-foreground dark:data-[selected]:border-input dark:data-[selected]:bg-input/30 dark:data-[selected]:text-foreground after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[selected]:after:opacity-100 px-1.5 sm:px-2",
                        attrs: {
                          role: 'tab',
                          'data-selected': '',
                          'data-slot': 'tabs-trigger',
                          id: 'landing-showcase-tab-0',
                          type: 'button',
                          tabindex: '0',
                        },
                        children: ['Dashboard'],
                      },
                      {
                        tag: 'button',
                        className:
                          "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[selected]:shadow-sm group-data-[variant=line]/tabs-list:data-[selected]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent data-[selected]:bg-background data-[selected]:text-foreground dark:data-[selected]:border-input dark:data-[selected]:bg-input/30 dark:data-[selected]:text-foreground after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[selected]:after:opacity-100 px-1.5 sm:px-2",
                        attrs: {
                          role: 'tab',
                          'data-slot': 'tabs-trigger',
                          id: 'landing-showcase-tab-1',
                          type: 'button',
                          tabindex: '-1',
                        },
                        children: ['Inbox'],
                      },
                      {
                        tag: 'button',
                        className:
                          "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[selected]:shadow-sm group-data-[variant=line]/tabs-list:data-[selected]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent data-[selected]:bg-background data-[selected]:text-foreground dark:data-[selected]:border-input dark:data-[selected]:bg-input/30 dark:data-[selected]:text-foreground after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[selected]:after:opacity-100 px-1.5 sm:px-2",
                        attrs: {
                          role: 'tab',
                          'data-slot': 'tabs-trigger',
                          id: 'landing-showcase-tab-2',
                          type: 'button',
                          tabindex: '-1',
                        },
                        children: ['Kanban'],
                      },
                      {
                        tag: 'button',
                        className:
                          "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[selected]:shadow-sm group-data-[variant=line]/tabs-list:data-[selected]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent data-[selected]:bg-background data-[selected]:text-foreground dark:data-[selected]:border-input dark:data-[selected]:bg-input/30 dark:data-[selected]:text-foreground after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[selected]:after:opacity-100 px-1.5 sm:px-2",
                        attrs: {
                          role: 'tab',
                          'data-slot': 'tabs-trigger',
                          id: 'landing-showcase-tab-3',
                          type: 'button',
                          tabindex: '-1',
                        },
                        children: ['Checkout'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className: 'flex-1 min-w-0 outline-none',
                    attrs: {
                      role: 'tabpanel',
                      'data-selected': '',
                      'data-slot': 'tabs-content',
                      id: 'landing-showcase-panel-0',
                      tabindex: '0',
                    },
                    children: [
                      {
                        tag: 'div',
                        className:
                          'overflow-hidden rounded-3xl bg-muted/50 p-2 shadow-[0_0_0_1px_var(--border),0_12px_40px_-24px_rgba(0,0,0,0.18)] sm:p-3',
                        attrs: {},
                        children: [
                          {
                            tag: 'div',
                            className:
                              'flex h-10 items-center gap-3 px-2 pb-2 sm:px-3',
                            attrs: {},
                            children: [
                              {
                                tag: 'div',
                                className: 'flex shrink-0 gap-1.5',
                                attrs: {
                                  'aria-hidden': 'true',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'size-2.5 rounded-full bg-foreground/20',
                                    attrs: {},
                                    children: [],
                                  },
                                  {
                                    tag: 'span',
                                    className:
                                      'size-2.5 rounded-full bg-foreground/20',
                                    attrs: {},
                                    children: [],
                                  },
                                  {
                                    tag: 'span',
                                    className:
                                      'size-2.5 rounded-full bg-foreground/20',
                                    attrs: {},
                                    children: [],
                                  },
                                ],
                              },
                              {
                                tag: 'span',
                                className:
                                  'text-xs font-medium text-foreground/80',
                                attrs: {},
                                children: ['Dashboard'],
                              },
                              {
                                tag: 'span',
                                className:
                                  'ml-auto inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'size-1.5 rounded-full bg-emerald-500',
                                    attrs: {},
                                    children: [],
                                  },
                                  'Live preview',
                                ],
                              },
                            ],
                          },
                          {
                            tag: 'div',
                            className:
                              'overflow-hidden rounded-xl bg-background shadow-[0_0_0_1px_var(--border)]',
                            attrs: {},
                            children: [
                              {
                                tag: 'iframe',
                                className:
                                  'block h-[620px] w-full border-0 bg-background sm:h-[680px]',
                                attrs: {
                                  loading: 'lazy',
                                  src: '/blocks/preview/tailwind--dashboard-01?preset=c4zqDt05ZlSWiDVrBQBe4Aa&appearance=light',
                                  title: 'Dashboard application preview',
                                },
                                children: [],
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
                tag: 'div',
                className:
                  'flex flex-wrap items-center justify-between gap-x-6 gap-y-2',
                attrs: {},
                children: [
                  {
                    tag: 'p',
                    className: 'text-sm text-muted-foreground',
                    attrs: {},
                    children: ['The whole picture, in one place.'],
                  },
                  {
                    tag: 'div',
                    className: 'flex items-center gap-5',
                    attrs: {},
                    children: [
                      {
                        tag: 'a',
                        className:
                          'inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        attrs: {
                          href: '/blocks#dashboard-01',
                        },
                        children: [
                          {
                            tag: 'img',
                            className: 'lucide lucide-code-xml size-4',
                            attrs: {
                              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-code-xml%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22m18%2016%204-4-4-4%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22m6%208-4%204%204%204%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22m14.5%204-5%2016%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                              alt: '',
                              width: '16',
                              height: '16',
                              'aria-hidden': 'true',
                            },
                            children: [],
                          },
                          'View code',
                        ],
                      },
                      {
                        tag: 'a',
                        className:
                          'inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        attrs: {
                          href: '/blocks/preview/tailwind--dashboard-01?preset=c4zqDt05ZlSWiDVrBQBe4Aa&appearance=light',
                        },
                        children: [
                          'Open example',
                          {
                            tag: 'img',
                            className: 'lucide lucide-arrow-up-right size-4',
                            attrs: {
                              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                              alt: '',
                              width: '16',
                              height: '16',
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
            ],
          },
        ],
      },
      {
        tag: 'section',
        className: 'mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20',
        attrs: {
          id: 'theme-studio',
        },
        children: [
          {
            tag: 'div',
            className: 'mb-8 flex max-w-2xl flex-col gap-3 md:mb-10',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className:
                  'text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl',
                attrs: {},
                children: ['Make it yours.'],
              },
              {
                tag: 'p',
                className:
                  'max-w-xl leading-relaxed text-pretty text-muted-foreground',
                attrs: {},
                children: [
                  'A different color, a softer corner, a new typeface. Same components. A completely different feeling.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className:
              'grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14',
            attrs: {},
            children: [
              {
                tag: 'div',
                className: 'flex flex-col gap-7',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className: 'grid gap-2',
                    attrs: {},
                    children: [
                      {
                        tag: 'p',
                        className: 'text-sm font-medium',
                        attrs: {},
                        children: ['Accent color'],
                      },
                      {
                        tag: 'div',
                        className: 'flex items-center gap-1',
                        attrs: {
                          role: 'group',
                          'aria-label': 'Theme studio accent color',
                        },
                        children: [
                          {
                            tag: 'button',
                            className:
                              'group flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition-[box-shadow,scale] active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring',
                            attrs: {
                              'aria-label': 'Studio Neutral',
                              'aria-pressed': 'false',
                              type: 'button',
                            },
                            children: [
                              {
                                tag: 'span',
                                className:
                                  'flex size-6 items-center justify-center rounded-full text-white transition-transform group-hover:scale-110',
                                attrs: {},
                                children: [],
                              },
                            ],
                          },
                          {
                            tag: 'button',
                            className:
                              'group flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition-[box-shadow,scale] active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring',
                            attrs: {
                              'aria-label': 'Studio Emerald',
                              'aria-pressed': 'true',
                              type: 'button',
                            },
                            children: [
                              {
                                tag: 'span',
                                className:
                                  'flex size-6 items-center justify-center rounded-full text-white ring-2 ring-foreground/20 ring-offset-2 ring-offset-background',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'img',
                                    className: 'lucide lucide-check size-3.5',
                                    attrs: {
                                      src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22rgb(255%2C%20255%2C%20255)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-check%20size-3.5%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M20%206%209%2017l-5-5%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                      alt: '',
                                      width: '14',
                                      height: '14',
                                      'aria-hidden': 'true',
                                    },
                                    children: [],
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            tag: 'button',
                            className:
                              'group flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition-[box-shadow,scale] active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring',
                            attrs: {
                              'aria-label': 'Studio Blue',
                              'aria-pressed': 'false',
                              type: 'button',
                            },
                            children: [
                              {
                                tag: 'span',
                                className:
                                  'flex size-6 items-center justify-center rounded-full text-white transition-transform group-hover:scale-110',
                                attrs: {},
                                children: [],
                              },
                            ],
                          },
                          {
                            tag: 'button',
                            className:
                              'group flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition-[box-shadow,scale] active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring',
                            attrs: {
                              'aria-label': 'Studio Violet',
                              'aria-pressed': 'false',
                              type: 'button',
                            },
                            children: [
                              {
                                tag: 'span',
                                className:
                                  'flex size-6 items-center justify-center rounded-full text-white transition-transform group-hover:scale-110',
                                attrs: {},
                                children: [],
                              },
                            ],
                          },
                          {
                            tag: 'button',
                            className:
                              'group flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition-[box-shadow,scale] active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring',
                            attrs: {
                              'aria-label': 'Studio Orange',
                              'aria-pressed': 'false',
                              type: 'button',
                            },
                            children: [
                              {
                                tag: 'span',
                                className:
                                  'flex size-6 items-center justify-center rounded-full text-white transition-transform group-hover:scale-110',
                                attrs: {},
                                children: [],
                              },
                            ],
                          },
                          {
                            tag: 'button',
                            className:
                              'group flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition-[box-shadow,scale] active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring',
                            attrs: {
                              'aria-label': 'Studio Rose',
                              'aria-pressed': 'false',
                              type: 'button',
                            },
                            children: [
                              {
                                tag: 'span',
                                className:
                                  'flex size-6 items-center justify-center rounded-full text-white transition-transform group-hover:scale-110',
                                attrs: {},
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
                    className: 'grid gap-3',
                    attrs: {},
                    children: [
                      {
                        tag: 'p',
                        className: 'text-sm font-medium',
                        attrs: {},
                        children: ['Corner radius'],
                      },
                      {
                        tag: 'div',
                        className: 'flex flex-wrap gap-2',
                        attrs: {
                          role: 'group',
                          'aria-label': 'Corner radius',
                        },
                        children: [
                          {
                            tag: 'button',
                            className:
                              'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-muted/70 text-foreground/75 hover:bg-muted hover:text-foreground',
                            attrs: {
                              'aria-pressed': 'false',
                              type: 'button',
                            },
                            children: ['Square'],
                          },
                          {
                            tag: 'button',
                            className:
                              'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-muted/70 text-foreground/75 hover:bg-muted hover:text-foreground',
                            attrs: {
                              'aria-pressed': 'false',
                              type: 'button',
                            },
                            children: ['Soft'],
                          },
                          {
                            tag: 'button',
                            className:
                              'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-foreground text-background',
                            attrs: {
                              'aria-pressed': 'true',
                              type: 'button',
                            },
                            children: ['Round'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className: 'grid gap-3',
                    attrs: {},
                    children: [
                      {
                        tag: 'p',
                        className: 'text-sm font-medium',
                        attrs: {},
                        children: ['Typeface'],
                      },
                      {
                        tag: 'div',
                        className: 'flex flex-wrap gap-2',
                        attrs: {
                          role: 'group',
                          'aria-label': 'Typeface',
                        },
                        children: [
                          {
                            tag: 'button',
                            className:
                              'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-foreground text-background',
                            attrs: {
                              'aria-pressed': 'true',
                              type: 'button',
                            },
                            children: ['Inter'],
                          },
                          {
                            tag: 'button',
                            className:
                              'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-muted/70 text-foreground/75 hover:bg-muted hover:text-foreground',
                            attrs: {
                              'aria-pressed': 'false',
                              type: 'button',
                            },
                            children: ['Geist'],
                          },
                          {
                            tag: 'button',
                            className:
                              'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-muted/70 text-foreground/75 hover:bg-muted hover:text-foreground',
                            attrs: {
                              'aria-pressed': 'false',
                              type: 'button',
                            },
                            children: ['Mono'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'a',
                    className:
                      'inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      href: '/create',
                    },
                    children: [
                      'Open the theme builder',
                      {
                        tag: 'img',
                        className: 'lucide lucide-arrow-up-right size-4',
                        attrs: {
                          src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                          alt: '',
                          width: '16',
                          height: '16',
                          'aria-hidden': 'true',
                        },
                        children: [],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'landing-studio min-w-0',
                attrs: {
                  'data-appearance': 'light',
                },
                children: [
                  {
                    tag: 'div',
                    className:
                      'create-board-theme grid min-h-[420px] place-items-center rounded-2xl bg-muted/40 p-5 sm:p-10',
                    attrs: {
                      'data-studio-preview': '',
                    },
                    children: [
                      {
                        tag: 'div',
                        className:
                          'w-full max-w-md overflow-hidden rounded-[calc(var(--radius)+8px)] bg-card text-card-foreground shadow-[0_0_0_1px_var(--border),0_16px_40px_-20px_rgba(0,0,0,0.15)]',
                        attrs: {},
                        children: [
                          {
                            tag: 'div',
                            className: 'flex items-center gap-3 border-b p-6',
                            attrs: {},
                            children: [
                              {
                                tag: 'span',
                                className:
                                  'flex size-10 items-center justify-center rounded-[var(--radius)] bg-primary text-primary-foreground',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'img',
                                    className: 'lucide lucide-blocks size-4',
                                    attrs: {
                                      src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.985%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-blocks%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M10%2022V7a1%201%200%200%200-1-1H4a2%202%200%200%200-2%202v12a2%202%200%200%200%202%202h12a2%202%200%200%200%202-2v-5a1%201%200%200%200-1-1H2%22%3E%3C%2Fpath%3E%3Crect%20height%3D%228%22%20rx%3D%221%22%20width%3D%228%22%20x%3D%2214%22%20y%3D%222%22%3E%3C%2Frect%3E%3C%2Fsvg%3E',
                                      alt: '',
                                      width: '16',
                                      height: '16',
                                      'aria-hidden': 'true',
                                    },
                                    children: [],
                                  },
                                ],
                              },
                              {
                                tag: 'div',
                                className: '',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'h3',
                                    className: 'text-base font-semibold',
                                    attrs: {},
                                    children: ['Studio workspace'],
                                  },
                                  {
                                    tag: 'p',
                                    className:
                                      'mt-1 text-xs text-muted-foreground',
                                    attrs: {},
                                    children: ['A space for your best ideas.'],
                                  },
                                ],
                              },
                              {
                                tag: 'span',
                                className: 'ml-auto',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80',
                                    attrs: {
                                      'data-slot': 'badge',
                                      'data-variant': 'secondary',
                                    },
                                    children: ['Pro'],
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            tag: 'div',
                            className: 'grid gap-5 p-6',
                            attrs: {},
                            children: [
                              {
                                tag: 'div',
                                className: 'flex items-center gap-3',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-foreground',
                                    attrs: {},
                                    children: ['AL'],
                                  },
                                  {
                                    tag: 'div',
                                    className: '',
                                    attrs: {},
                                    children: [
                                      {
                                        tag: 'p',
                                        className: 'text-sm font-medium',
                                        attrs: {},
                                        children: ['Alex Lee'],
                                      },
                                      {
                                        tag: 'p',
                                        className:
                                          'text-xs text-muted-foreground',
                                        attrs: {},
                                        children: ['Designer'],
                                      },
                                    ],
                                  },
                                  {
                                    tag: 'span',
                                    className:
                                      'ml-auto text-xs text-muted-foreground',
                                    attrs: {},
                                    children: ['Member'],
                                  },
                                ],
                              },
                              {
                                tag: 'div',
                                className: 'flex items-center gap-3',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-foreground',
                                    attrs: {},
                                    children: ['JM'],
                                  },
                                  {
                                    tag: 'div',
                                    className: '',
                                    attrs: {},
                                    children: [
                                      {
                                        tag: 'p',
                                        className: 'text-sm font-medium',
                                        attrs: {},
                                        children: ['Jamie Morgan'],
                                      },
                                      {
                                        tag: 'p',
                                        className:
                                          'text-xs text-muted-foreground',
                                        attrs: {},
                                        children: ['Developer'],
                                      },
                                    ],
                                  },
                                  {
                                    tag: 'span',
                                    className:
                                      'ml-auto text-xs text-muted-foreground',
                                    attrs: {},
                                    children: ['Member'],
                                  },
                                ],
                              },
                              {
                                tag: 'div',
                                className: 'border-t pt-5',
                                attrs: {},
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
                                          'data-checked': '',
                                          'data-slot': 'switch',
                                          'data-size': 'default',
                                          id: 'studio-notifications-control',
                                          tabindex: '0',
                                          type: 'button',
                                        },
                                        children: [
                                          {
                                            tag: 'span',
                                            className:
                                              'pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]:size-4 group-data-[size=sm]:size-3 dark:bg-foreground dark:group-data-[checked]:bg-primary-foreground translate-x-[calc(100%-2px)]',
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
                                              id: 'studio-notifications-label',
                                            },
                                            children: [
                                              'Workspace notifications',
                                            ],
                                          },
                                          {
                                            tag: 'p',
                                            className:
                                              'text-muted-foreground text-sm',
                                            attrs: {
                                              id: 'studio-notifications-description',
                                            },
                                            children: [
                                              'Keep up with your team.',
                                            ],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                              {
                                tag: 'button',
                                className:
                                  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-primary text-primary-foreground hover:bg-primary/80 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-10 w-full rounded-[var(--radius)]",
                                attrs: {
                                  'data-slot': 'button',
                                  'data-state': 'idle',
                                  'data-variant': 'default',
                                  'data-size': 'default',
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
                                        className: 'lucide lucide-plus size-4',
                                        attrs: {
                                          src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.985%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-plus%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M5%2012h14%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M12%205v14%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                          alt: '',
                                          width: '16',
                                          height: '16',
                                          'aria-hidden': 'true',
                                        },
                                        children: [],
                                      },
                                      'Join this workspace',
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
                    className:
                      'mt-3 text-center font-mono text-[11px] text-muted-foreground',
                    attrs: {},
                    children: [
                      '--primary · --radius · --font-sans / c4zqDt05ZlSWjuWvdE9SDdw',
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
        className: 'mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20',
        attrs: {
          id: 'state-demo',
        },
        children: [
          {
            tag: 'div',
            className: 'mb-8 flex max-w-2xl flex-col gap-3 md:mb-10',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className:
                  'text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl',
                attrs: {},
                children: ['See every state change.'],
              },
              {
                tag: 'p',
                className:
                  'max-w-xl leading-relaxed text-pretty text-muted-foreground',
                attrs: {},
                children: [
                  'Type, toggle, open a dialog. The interface on the left and the model on the right tell the same story.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className:
              'grid overflow-hidden rounded-2xl bg-muted/30 shadow-[0_0_0_1px_var(--border)] md:grid-cols-2',
            attrs: {},
            children: [
              {
                tag: 'div',
                className:
                  'flex min-w-0 flex-col justify-center gap-6 p-6 sm:p-10',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className: 'flex items-center justify-between',
                    attrs: {},
                    children: [
                      {
                        tag: 'h3',
                        className: 'text-base font-semibold',
                        attrs: {},
                        children: ['Project settings'],
                      },
                      {
                        tag: 'button',
                        className:
                          "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 h-10",
                        attrs: {
                          'data-slot': 'button',
                          'data-state': 'idle',
                          'aria-label': 'Reset state demo',
                          'data-variant': 'ghost',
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
                            children: [
                              {
                                tag: 'img',
                                className: 'lucide lucide-rotate-ccw size-4',
                                attrs: {
                                  src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.145%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-rotate-ccw%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M3%2012a9%209%200%201%200%209-9%209.75%209.75%200%200%200-6.74%202.74L3%208%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M3%203v5h5%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                  alt: '',
                                  width: '16',
                                  height: '16',
                                  'aria-hidden': 'true',
                                },
                                children: [],
                              },
                              'Reset',
                            ],
                          },
                        ],
                      },
                    ],
                  },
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
                        children: ['Project name'],
                      },
                      {
                        tag: 'input',
                        className:
                          'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex w-full min-w-0 rounded-md border px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 bg-background',
                        attrs: {
                          'data-slot': 'input',
                          id: 'landing-project-name',
                          type: 'text',
                          placeholder: 'Give your project a name',
                          value: 'My next project',
                        },
                        children: [],
                      },
                    ],
                  },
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
                          'data-checked': '',
                          'data-slot': 'switch',
                          'data-size': 'default',
                          id: 'landing-state-notifications-control',
                          tabindex: '0',
                          type: 'button',
                        },
                        children: [
                          {
                            tag: 'span',
                            className:
                              'pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]:size-4 group-data-[size=sm]:size-3 dark:bg-foreground dark:group-data-[checked]:bg-primary-foreground translate-x-[calc(100%-2px)]',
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
                              id: 'landing-state-notifications-label',
                            },
                            children: ['Email notifications'],
                          },
                          {
                            tag: 'p',
                            className: 'text-muted-foreground text-sm',
                            attrs: {
                              id: 'landing-state-notifications-description',
                            },
                            children: ['A heads-up when something changes.'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex items-center justify-between gap-4 border-t pt-5',
                    attrs: {},
                    children: [
                      {
                        tag: 'p',
                        className: 'text-xs text-muted-foreground',
                        attrs: {},
                        children: ['Your model owns the interaction.'],
                      },
                      {
                        tag: 'button',
                        className:
                          "group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 gap-1.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-10 rounded-full px-4",
                        attrs: {
                          'data-slot': 'button',
                          'data-state': 'idle',
                          'data-variant': 'outline',
                          'data-size': 'default',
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
                              'Open dialog',
                              {
                                tag: 'img',
                                className:
                                  'lucide lucide-arrow-up-right size-4',
                                attrs: {
                                  src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.145%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                  alt: '',
                                  width: '16',
                                  height: '16',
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
                ],
              },
              {
                tag: 'div',
                className: 'flex min-w-0 flex-col bg-zinc-950 text-zinc-100',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className:
                      'flex items-center justify-between border-b border-white/10 px-6 py-4',
                    attrs: {},
                    children: [
                      {
                        tag: 'span',
                        className: 'font-mono text-xs text-zinc-400',
                        attrs: {},
                        children: ['Model'],
                      },
                      {
                        tag: 'span',
                        className:
                          'inline-flex items-center gap-1.5 text-[11px] text-emerald-300',
                        attrs: {},
                        children: [
                          {
                            tag: 'span',
                            className: 'size-1.5 rounded-full bg-emerald-400',
                            attrs: {},
                            children: [],
                          },
                          'Live',
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'min-h-44 px-6 py-6 font-mono text-xs leading-7 sm:text-sm',
                    attrs: {
                      'data-model-inspector': '',
                    },
                    children: [
                      {
                        tag: 'p',
                        className: 'text-zinc-400',
                        attrs: {},
                        children: ['{'],
                      },
                      {
                        tag: 'div',
                        className: 'flex min-w-0 gap-2',
                        attrs: {},
                        children: [
                          {
                            tag: 'span',
                            className: 'shrink-0 text-zinc-400',
                            attrs: {},
                            children: ['  projectName:'],
                          },
                          {
                            tag: 'span',
                            className: 'break-all text-amber-200',
                            attrs: {},
                            children: ['"My next project"'],
                          },
                          {
                            tag: 'span',
                            className: 'text-zinc-400',
                            attrs: {},
                            children: [','],
                          },
                        ],
                      },
                      {
                        tag: 'div',
                        className: 'flex min-w-0 gap-2',
                        attrs: {},
                        children: [
                          {
                            tag: 'span',
                            className: 'shrink-0 text-zinc-400',
                            attrs: {},
                            children: ['  notifications:'],
                          },
                          {
                            tag: 'span',
                            className: 'text-emerald-300',
                            attrs: {},
                            children: ['true'],
                          },
                          {
                            tag: 'span',
                            className: 'text-zinc-400',
                            attrs: {},
                            children: [','],
                          },
                        ],
                      },
                      {
                        tag: 'div',
                        className: 'flex min-w-0 gap-2',
                        attrs: {},
                        children: [
                          {
                            tag: 'span',
                            className: 'shrink-0 text-zinc-400',
                            attrs: {},
                            children: ['  dialog.isOpen:'],
                          },
                          {
                            tag: 'span',
                            className: 'text-emerald-300',
                            attrs: {},
                            children: ['false'],
                          },
                          {
                            tag: 'span',
                            className: 'text-zinc-400',
                            attrs: {},
                            children: [','],
                          },
                        ],
                      },
                      {
                        tag: 'p',
                        className: 'text-zinc-400',
                        attrs: {},
                        children: ['}'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className: 'mt-auto border-t border-white/10 px-6 py-5',
                    attrs: {},
                    children: [
                      {
                        tag: 'p',
                        className:
                          'mb-3 text-[10px] tracking-widest text-zinc-400 uppercase',
                        attrs: {},
                        children: ['Recent messages'],
                      },
                      {
                        tag: 'ol',
                        className: 'grid gap-2',
                        attrs: {
                          'data-event-log': '',
                        },
                        children: [
                          {
                            tag: 'li',
                            className:
                              'flex items-center gap-3 font-mono text-[11px]',
                            attrs: {},
                            children: [
                              {
                                tag: 'span',
                                className: 'size-1 rounded-full bg-emerald-400',
                                attrs: {},
                                children: [],
                              },
                              {
                                tag: 'span',
                                className: 'text-zinc-200',
                                attrs: {},
                                children: ['Initialized'],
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
            tag: 'dialog',
            className:
              'bg-transparent p-0 open:flex items-center justify-center',
            attrs: {
              id: 'landing-state-dialog',
            },
            children: [],
          },
        ],
      },
      {
        tag: 'section',
        className: 'mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20',
        attrs: {
          id: 'playground',
        },
        children: [
          {
            tag: 'div',
            className: 'flex flex-wrap items-end justify-between gap-5',
            attrs: {},
            children: [
              {
                tag: 'div',
                className: 'mb-8 flex max-w-2xl flex-col gap-3 md:mb-10',
                attrs: {},
                children: [
                  {
                    tag: 'h2',
                    className:
                      'text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl',
                    attrs: {},
                    children: ['Try the details.'],
                  },
                  {
                    tag: 'p',
                    className:
                      'max-w-xl leading-relaxed text-pretty text-muted-foreground',
                    attrs: {},
                    children: [
                      'Search, select, sort. A few of the little interactions that make an interface feel right.',
                    ],
                  },
                ],
              },
              {
                tag: 'a',
                className:
                  'inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mb-10',
                attrs: {
                  href: '/docs/components/accordion',
                },
                children: [
                  'Browse 125 components',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-right size-4',
                    attrs: {
                      src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M5%2012h14%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22m12%205%207%207-7%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                      alt: '',
                      width: '16',
                      height: '16',
                      'aria-hidden': 'true',
                    },
                    children: [],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3',
            attrs: {},
            children: [
              {
                tag: 'article',
                className:
                  'flex min-w-0 flex-col rounded-2xl bg-background shadow-[0_0_0_1px_var(--border)]',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className:
                      'flex min-h-52 flex-1 flex-col justify-center gap-4 p-6',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className:
                          'flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground',
                        attrs: {
                          'data-slot': 'command',
                        },
                        children: [
                          {
                            tag: 'div',
                            className:
                              "relative flex h-9 items-center gap-2 border-b px-3 before:shrink-0 before:text-sm before:text-muted-foreground before:content-['⌕'] data-[size=sm]:h-8",
                            attrs: {
                              'data-slot': 'command-input-wrapper',
                              'data-size': 'default',
                              id: 'landing-framework-input-wrapper',
                            },
                            children: [
                              {
                                tag: 'input',
                                className:
                                  'flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
                                attrs: {
                                  role: 'combobox',
                                  'aria-expanded': 'false',
                                  'aria-label': 'Search frameworks',
                                  'data-slot': 'command-input',
                                  id: 'landing-framework-input',
                                  placeholder: 'Search frameworks…',
                                  value: '',
                                },
                                children: [],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        tag: 'p',
                        className: 'text-xs text-muted-foreground',
                        attrs: {},
                        children: ['Try typing “Effect UI”.'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex items-start justify-between gap-3 border-t px-6 py-5',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: '',
                        attrs: {},
                        children: [
                          {
                            tag: 'h3',
                            className: 'text-sm font-semibold',
                            attrs: {},
                            children: ['Combobox'],
                          },
                          {
                            tag: 'p',
                            className:
                              'mt-1 text-xs leading-relaxed text-muted-foreground',
                            attrs: {},
                            children: [
                              'Find your framework. Keyboard included.',
                            ],
                          },
                        ],
                      },
                      {
                        tag: 'a',
                        className:
                          'flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        attrs: {
                          'aria-label': 'Combobox documentation',
                          href: '/docs/components/combobox',
                        },
                        children: [
                          {
                            tag: 'img',
                            className: 'lucide lucide-arrow-up-right size-4',
                            attrs: {
                              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                              alt: '',
                              width: '16',
                              height: '16',
                              'aria-hidden': 'true',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'sr-only',
                        attrs: {},
                        children: ['01'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'article',
                className:
                  'flex min-w-0 flex-col rounded-2xl bg-background shadow-[0_0_0_1px_var(--border)]',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className:
                      'flex min-h-52 flex-1 flex-col justify-center gap-4 p-6',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: 'grid gap-2',
                        attrs: {
                          'data-slot': 'field',
                          role: 'group',
                          'data-invalid': 'false',
                        },
                        children: [
                          {
                            tag: 'span',
                            className:
                              'flex items-center gap-2 text-sm leading-none font-medium select-none',
                            attrs: {
                              id: 'landing-date-range-label',
                            },
                            children: ['Project timeline'],
                          },
                          {
                            tag: 'div',
                            className: 'relative',
                            attrs: {
                              'data-slot': 'date-range-input',
                              'data-invalid': 'false',
                            },
                            children: [
                              {
                                tag: 'div',
                                className:
                                  'relative flex items-center gap-2 rounded-md border border-input bg-transparent dark:bg-input/30 py-1 px-2 shadow-xs transition-[color,box-shadow] outline-none hover:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--input)_30%,transparent)] focus-within:border-ring focus-within:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--ring)_50%,transparent)] aria-disabled:cursor-not-allowed aria-disabled:opacity-50 data-[invalid=true]:border-destructive dark:data-[invalid=true]:focus-within:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--destructive)_40%,transparent)] data-[invalid=true]:focus-within:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--destructive)_20%,transparent)] h-8 min-w-45',
                                attrs: {
                                  'data-slot': 'date-range-input-wrapper',
                                  'data-invalid': 'false',
                                },
                                children: [
                                  {
                                    tag: 'button',
                                    className:
                                      'inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-hidden transition-colors hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 [&>svg]:size-4',
                                    attrs: {
                                      'aria-label': 'Open calendar',
                                      type: 'button',
                                      tabindex: '-1',
                                    },
                                    children: [
                                      {
                                        tag: 'img',
                                        className:
                                          'lucide lucide-calendar size-4',
                                        attrs: {
                                          src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-calendar%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M8%202v4%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M16%202v4%22%3E%3C%2Fpath%3E%3Crect%20height%3D%2218%22%20rx%3D%222%22%20width%3D%2218%22%20x%3D%223%22%20y%3D%224%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M3%2010h18%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                          alt: '',
                                          width: '16',
                                          height: '16',
                                          'aria-hidden': 'true',
                                        },
                                        children: [],
                                      },
                                    ],
                                  },
                                  {
                                    tag: 'button',
                                    className:
                                      'block min-w-0 flex-1 cursor-pointer overflow-hidden bg-transparent text-start text-sm text-nowrap text-ellipsis outline-hidden disabled:cursor-default text-muted-foreground',
                                    attrs: {
                                      'aria-expanded': 'false',
                                      'aria-label':
                                        'Project timeline: Pick your dates',
                                      id: 'landing-date-range-popover-button',
                                      type: 'button',
                                    },
                                    children: ['Pick your dates'],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        tag: 'p',
                        className: 'text-xs text-muted-foreground',
                        attrs: {},
                        children: ['Pick a start date, then an end date.'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex items-start justify-between gap-3 border-t px-6 py-5',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: '',
                        attrs: {},
                        children: [
                          {
                            tag: 'h3',
                            className: 'text-sm font-semibold',
                            attrs: {},
                            children: ['Date range'],
                          },
                          {
                            tag: 'p',
                            className:
                              'mt-1 text-xs leading-relaxed text-muted-foreground',
                            attrs: {},
                            children: ['Two clicks. One well-defined range.'],
                          },
                        ],
                      },
                      {
                        tag: 'a',
                        className:
                          'flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        attrs: {
                          'aria-label': 'Date range documentation',
                          href: '/docs/components/date-range-input',
                        },
                        children: [
                          {
                            tag: 'img',
                            className: 'lucide lucide-arrow-up-right size-4',
                            attrs: {
                              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                              alt: '',
                              width: '16',
                              height: '16',
                              'aria-hidden': 'true',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'sr-only',
                        attrs: {},
                        children: ['02'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'article',
                className:
                  'flex min-w-0 flex-col rounded-2xl bg-background shadow-[0_0_0_1px_var(--border)]',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className:
                      'flex min-h-52 flex-1 flex-col justify-center gap-4 p-6',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: 'flex justify-center',
                        attrs: {},
                        children: [
                          {
                            tag: 'button',
                            className:
                              "group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 gap-1.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-10 rounded-full px-5",
                            attrs: {
                              'data-slot': 'button',
                              'data-state': 'idle',
                              'data-variant': 'outline',
                              'data-size': 'default',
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
                                    className:
                                      'lucide lucide-app-window size-4',
                                    attrs: {
                                      src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.145%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-app-window%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2216%22%20rx%3D%222%22%20width%3D%2220%22%20x%3D%222%22%20y%3D%224%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M10%204v4%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M2%208h20%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M6%204v4%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                      alt: '',
                                      width: '16',
                                      height: '16',
                                      'aria-hidden': 'true',
                                    },
                                    children: [],
                                  },
                                  'Try a dialog',
                                ],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        tag: 'p',
                        className: 'text-center text-xs text-muted-foreground',
                        attrs: {},
                        children: ['Open it. Tab around. Press Escape.'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex items-start justify-between gap-3 border-t px-6 py-5',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: '',
                        attrs: {},
                        children: [
                          {
                            tag: 'h3',
                            className: 'text-sm font-semibold',
                            attrs: {},
                            children: ['Dialog'],
                          },
                          {
                            tag: 'p',
                            className:
                              'mt-1 text-xs leading-relaxed text-muted-foreground',
                            attrs: {},
                            children: ['Focus goes in. Focus comes back.'],
                          },
                        ],
                      },
                      {
                        tag: 'a',
                        className:
                          'flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        attrs: {
                          'aria-label': 'Dialog documentation',
                          href: '/docs/components/dialog',
                        },
                        children: [
                          {
                            tag: 'img',
                            className: 'lucide lucide-arrow-up-right size-4',
                            attrs: {
                              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                              alt: '',
                              width: '16',
                              height: '16',
                              'aria-hidden': 'true',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'sr-only',
                        attrs: {},
                        children: ['03'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'article',
                className:
                  'flex min-w-0 flex-col rounded-2xl bg-background shadow-[0_0_0_1px_var(--border)]',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className:
                      'flex min-h-52 flex-1 flex-col justify-center gap-4 p-6',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: 'relative w-full overflow-x-auto',
                        attrs: {
                          'data-slot': 'table-container',
                          tabindex: '0',
                        },
                        children: [
                          {
                            tag: 'table',
                            className: 'w-full caption-bottom text-sm',
                            attrs: {
                              'data-slot': 'table',
                            },
                            children: [
                              {
                                tag: 'thead',
                                className: '[&_tr]:border-b',
                                attrs: {
                                  'data-slot': 'table-header',
                                },
                                children: [
                                  {
                                    tag: 'tr',
                                    className:
                                      'border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[selected]:bg-muted',
                                    attrs: {
                                      'data-slot': 'table-row',
                                    },
                                    children: [
                                      {
                                        tag: 'th',
                                        className:
                                          'h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
                                        attrs: {
                                          'data-slot': 'table-head',
                                        },
                                        children: ['Project'],
                                      },
                                      {
                                        tag: 'th',
                                        className: 'text-right',
                                        attrs: {},
                                        children: [
                                          {
                                            tag: 'button',
                                            className:
                                              "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 h-10",
                                            attrs: {
                                              'data-slot': 'button',
                                              'data-state': 'idle',
                                              'aria-label':
                                                'Sort projects by members',
                                              'data-variant': 'ghost',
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
                                                children: [
                                                  'Members',
                                                  {
                                                    tag: 'img',
                                                    className:
                                                      'lucide lucide-arrow-down size-4',
                                                    attrs: {
                                                      src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.145%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-down%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M12%205v14%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22m19%2012-7%207-7-7%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                                      alt: '',
                                                      width: '16',
                                                      height: '16',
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
                                    ],
                                  },
                                ],
                              },
                              {
                                tag: 'tbody',
                                className: '[&_tr:last-child]:border-0',
                                attrs: {
                                  'data-slot': 'table-body',
                                },
                                children: [
                                  {
                                    tag: 'tr',
                                    className:
                                      'border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[selected]:bg-muted',
                                    attrs: {
                                      'data-slot': 'table-row',
                                    },
                                    children: [
                                      {
                                        tag: 'td',
                                        className:
                                          'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
                                        attrs: {
                                          'data-slot': 'table-cell',
                                        },
                                        children: ['Design system'],
                                      },
                                      {
                                        tag: 'td',
                                        className:
                                          'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] text-right tabular-nums',
                                        attrs: {
                                          'data-slot': 'table-cell',
                                        },
                                        children: ['12'],
                                      },
                                    ],
                                  },
                                  {
                                    tag: 'tr',
                                    className:
                                      'border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[selected]:bg-muted',
                                    attrs: {
                                      'data-slot': 'table-row',
                                    },
                                    children: [
                                      {
                                        tag: 'td',
                                        className:
                                          'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
                                        attrs: {
                                          'data-slot': 'table-cell',
                                        },
                                        children: ['Website'],
                                      },
                                      {
                                        tag: 'td',
                                        className:
                                          'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] text-right tabular-nums',
                                        attrs: {
                                          'data-slot': 'table-cell',
                                        },
                                        children: ['8'],
                                      },
                                    ],
                                  },
                                  {
                                    tag: 'tr',
                                    className:
                                      'border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[selected]:bg-muted',
                                    attrs: {
                                      'data-slot': 'table-row',
                                    },
                                    children: [
                                      {
                                        tag: 'td',
                                        className:
                                          'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
                                        attrs: {
                                          'data-slot': 'table-cell',
                                        },
                                        children: ['Mobile app'],
                                      },
                                      {
                                        tag: 'td',
                                        className:
                                          'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] text-right tabular-nums',
                                        attrs: {
                                          'data-slot': 'table-cell',
                                        },
                                        children: ['5'],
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
                    tag: 'div',
                    className:
                      'flex items-start justify-between gap-3 border-t px-6 py-5',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: '',
                        attrs: {},
                        children: [
                          {
                            tag: 'h3',
                            className: 'text-sm font-semibold',
                            attrs: {},
                            children: ['Data table'],
                          },
                          {
                            tag: 'p',
                            className:
                              'mt-1 text-xs leading-relaxed text-muted-foreground',
                            attrs: {},
                            children: ['A little order for your information.'],
                          },
                        ],
                      },
                      {
                        tag: 'a',
                        className:
                          'flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        attrs: {
                          'aria-label': 'Data table documentation',
                          href: '/docs/components/data-table',
                        },
                        children: [
                          {
                            tag: 'img',
                            className: 'lucide lucide-arrow-up-right size-4',
                            attrs: {
                              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                              alt: '',
                              width: '16',
                              height: '16',
                              'aria-hidden': 'true',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'sr-only',
                        attrs: {},
                        children: ['04'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'article',
                className:
                  'flex min-w-0 flex-col rounded-2xl bg-background shadow-[0_0_0_1px_var(--border)]',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className:
                      'flex min-h-52 flex-1 flex-col justify-center gap-4 p-6',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className:
                          'flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground',
                        attrs: {
                          'data-slot': 'command',
                        },
                        children: [
                          {
                            tag: 'div',
                            className: '',
                            attrs: {
                              role: 'status',
                            },
                            children: [],
                          },
                          {
                            tag: 'div',
                            className:
                              'flex h-9 items-center gap-2 border-b px-3',
                            attrs: {
                              'data-slot': 'command-input-wrapper',
                            },
                            children: [
                              {
                                tag: 'span',
                                className:
                                  'order-first shrink-0 opacity-50 outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                                attrs: {
                                  'aria-hidden': 'true',
                                },
                                children: [
                                  {
                                    tag: 'img',
                                    className: 'lucide lucide-search size-4',
                                    attrs: {
                                      src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.145%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-search%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22m21%2021-4.34-4.34%22%3E%3C%2Fpath%3E%3Ccircle%20cx%3D%2211%22%20cy%3D%2211%22%20r%3D%228%22%3E%3C%2Fcircle%3E%3C%2Fsvg%3E',
                                      alt: '',
                                      width: '16',
                                      height: '16',
                                      'aria-hidden': 'true',
                                    },
                                    children: [],
                                  },
                                ],
                              },
                              {
                                tag: 'input',
                                className:
                                  'flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
                                attrs: {
                                  role: 'combobox',
                                  'aria-expanded': 'true',
                                  'aria-label': 'Find an action',
                                  'data-slot': 'command-input',
                                  id: 'landing-command-input',
                                  placeholder: 'Find an action…',
                                  value: '',
                                },
                                children: [],
                              },
                            ],
                          },
                          {
                            tag: 'div',
                            className: 'w-full overflow-hidden',
                            attrs: {
                              role: 'listbox',
                              'data-slot': 'command-list',
                              id: 'landing-command-items',
                            },
                            children: [
                              {
                                tag: 'div',
                                className:
                                  'max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto p-1',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'div',
                                    className:
                                      "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[active]:bg-accent data-[active]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
                                    attrs: {
                                      role: 'option',
                                      'data-active': '',
                                      id: 'landing-command-item-0',
                                    },
                                    children: [
                                      {
                                        tag: 'span',
                                        className: 'contents',
                                        attrs: {
                                          'data-slot': 'command-item',
                                        },
                                        children: [
                                          {
                                            tag: 'span',
                                            className: '',
                                            attrs: {},
                                            children: ['Create project'],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                  {
                                    tag: 'div',
                                    className:
                                      "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[active]:bg-accent data-[active]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
                                    attrs: {
                                      role: 'option',
                                      id: 'landing-command-item-1',
                                    },
                                    children: [
                                      {
                                        tag: 'span',
                                        className: 'contents',
                                        attrs: {
                                          'data-slot': 'command-item',
                                        },
                                        children: [
                                          {
                                            tag: 'span',
                                            className: '',
                                            attrs: {},
                                            children: ['Invite a teammate'],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                  {
                                    tag: 'div',
                                    className:
                                      "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[active]:bg-accent data-[active]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
                                    attrs: {
                                      role: 'option',
                                      id: 'landing-command-item-2',
                                    },
                                    children: [
                                      {
                                        tag: 'span',
                                        className: 'contents',
                                        attrs: {
                                          'data-slot': 'command-item',
                                        },
                                        children: [
                                          {
                                            tag: 'span',
                                            className: '',
                                            attrs: {},
                                            children: ['Open settings'],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                  {
                                    tag: 'div',
                                    className:
                                      "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[active]:bg-accent data-[active]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
                                    attrs: {
                                      role: 'option',
                                      id: 'landing-command-item-3',
                                    },
                                    children: [
                                      {
                                        tag: 'span',
                                        className: 'contents',
                                        attrs: {
                                          'data-slot': 'command-item',
                                        },
                                        children: [
                                          {
                                            tag: 'span',
                                            className: '',
                                            attrs: {},
                                            children: ['View documentation'],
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
                        className: 'text-xs text-muted-foreground',
                        attrs: {},
                        children: [
                          'Search, then use the arrow keys and Enter.',
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex items-start justify-between gap-3 border-t px-6 py-5',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: '',
                        attrs: {},
                        children: [
                          {
                            tag: 'h3',
                            className: 'text-sm font-semibold',
                            attrs: {},
                            children: ['Command'],
                          },
                          {
                            tag: 'p',
                            className:
                              'mt-1 text-xs leading-relaxed text-muted-foreground',
                            attrs: {},
                            children: [
                              'The shortest route to the next action.',
                            ],
                          },
                        ],
                      },
                      {
                        tag: 'a',
                        className:
                          'flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        attrs: {
                          'aria-label': 'Command documentation',
                          href: '/docs/components/command',
                        },
                        children: [
                          {
                            tag: 'img',
                            className: 'lucide lucide-arrow-up-right size-4',
                            attrs: {
                              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                              alt: '',
                              width: '16',
                              height: '16',
                              'aria-hidden': 'true',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'sr-only',
                        attrs: {},
                        children: ['05'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'article',
                className:
                  'flex min-w-0 flex-col rounded-2xl bg-background shadow-[0_0_0_1px_var(--border)]',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className:
                      'flex min-h-52 flex-1 flex-col justify-center gap-4 p-6',
                    attrs: {},
                    children: [
                      {
                        tag: 'form',
                        className: 'grid gap-3',
                        attrs: {
                          'aria-label': 'Email validation demo',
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
                                children: ['Your email'],
                              },
                              {
                                tag: 'input',
                                className:
                                  'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex w-full min-w-0 rounded-md border bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10',
                                attrs: {
                                  'data-slot': 'input',
                                  id: 'landing-form-email',
                                  type: 'email',
                                  placeholder: 'you@example.com',
                                  value: '',
                                },
                                children: [],
                              },
                            ],
                          },
                          {
                            tag: 'button',
                            className:
                              "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-10",
                            attrs: {
                              'data-slot': 'button',
                              'data-state': 'idle',
                              'data-variant': 'secondary',
                              'data-size': 'default',
                              type: 'submit',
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
                                  'Check email',
                                  {
                                    tag: 'img',
                                    className:
                                      'lucide lucide-arrow-right size-4',
                                    attrs: {
                                      src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.205%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M5%2012h14%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22m12%205%207%207-7%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                      alt: '',
                                      width: '16',
                                      height: '16',
                                      'aria-hidden': 'true',
                                    },
                                    children: [],
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            tag: 'p',
                            className: 'text-xs text-muted-foreground',
                            attrs: {
                              role: 'status',
                              id: 'landing-email-feedback',
                            },
                            children: [
                              'Try a valid address, or an incomplete one.',
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex items-start justify-between gap-3 border-t px-6 py-5',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: '',
                        attrs: {},
                        children: [
                          {
                            tag: 'h3',
                            className: 'text-sm font-semibold',
                            attrs: {},
                            children: ['Form validation'],
                          },
                          {
                            tag: 'p',
                            className:
                              'mt-1 text-xs leading-relaxed text-muted-foreground',
                            attrs: {},
                            children: [
                              'Helpful feedback, exactly when needed.',
                            ],
                          },
                        ],
                      },
                      {
                        tag: 'a',
                        className:
                          'flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        attrs: {
                          'aria-label': 'Form validation documentation',
                          href: '/docs/components/form',
                        },
                        children: [
                          {
                            tag: 'img',
                            className: 'lucide lucide-arrow-up-right size-4',
                            attrs: {
                              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                              alt: '',
                              width: '16',
                              height: '16',
                              'aria-hidden': 'true',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'sr-only',
                        attrs: {},
                        children: ['06'],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            tag: 'dialog',
            className:
              'bg-transparent p-0 open:flex items-center justify-center',
            attrs: {
              id: 'landing-playground-dialog',
            },
            children: [],
          },
        ],
      },
      {
        tag: 'section',
        className: 'mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20',
        attrs: {
          id: 'charts-preview',
        },
        children: [
          {
            tag: 'div',
            className: 'mb-8 flex max-w-2xl flex-col gap-3 md:mb-10',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className:
                  'text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl',
                attrs: {},
                children: ['Explore the data.'],
              },
              {
                tag: 'p',
                className:
                  'max-w-xl leading-relaxed text-pretty text-muted-foreground',
                attrs: {},
                children: [
                  'Charts with the same attention to the axes, the tooltips, and everything in between. Move your cursor. Change the view.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className:
              'rounded-2xl bg-background p-5 shadow-[0_0_0_1px_var(--border)] sm:p-8',
            attrs: {},
            children: [
              {
                tag: 'div',
                className: 'flex flex-wrap items-start justify-between gap-5',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className: '',
                    attrs: {},
                    children: [
                      {
                        tag: 'p',
                        className: 'text-sm text-muted-foreground',
                        attrs: {},
                        children: ['Total visitors'],
                      },
                      {
                        tag: 'p',
                        className:
                          'mt-2 text-3xl font-semibold tracking-tight tabular-nums',
                        attrs: {},
                        children: ['9,480'],
                      },
                      {
                        tag: 'p',
                        className: 'mt-1 text-xs text-muted-foreground',
                        attrs: {},
                        children: ['Sample data · Your next application'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className: 'flex rounded-full bg-muted/70 p-1',
                    attrs: {
                      role: 'group',
                      'aria-label': 'Chart period',
                    },
                    children: [
                      {
                        tag: 'button',
                        className:
                          'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-foreground/75 hover:text-foreground',
                        attrs: {
                          'aria-pressed': 'false',
                          type: 'button',
                        },
                        children: ['7 days'],
                      },
                      {
                        tag: 'button',
                        className:
                          'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-background text-foreground shadow-sm',
                        attrs: {
                          'aria-pressed': 'true',
                          type: 'button',
                        },
                        children: ['30 days'],
                      },
                      {
                        tag: 'button',
                        className:
                          'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-foreground/75 hover:text-foreground',
                        attrs: {
                          'aria-pressed': 'false',
                          type: 'button',
                        },
                        children: ['90 days'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'mt-8 flex flex-wrap gap-2',
                attrs: {
                  role: 'group',
                  'aria-label': 'Chart series',
                },
                children: [
                  {
                    tag: 'button',
                    className:
                      'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-muted text-foreground',
                    attrs: {
                      'aria-pressed': 'true',
                      type: 'button',
                    },
                    children: ['Both series'],
                  },
                  {
                    tag: 'button',
                    className:
                      'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-foreground/75 hover:bg-muted/50',
                    attrs: {
                      'aria-pressed': 'false',
                      type: 'button',
                    },
                    children: ['Visitors'],
                  },
                  {
                    tag: 'button',
                    className:
                      'h-10 rounded-full px-4 text-sm transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-foreground/75 hover:bg-muted/50',
                    attrs: {
                      'aria-pressed': 'false',
                      type: 'button',
                    },
                    children: ['Signups'],
                  },
                ],
              },
              {
                tag: 'div',
                className:
                  'mt-5 w-full [&>[data-slot=echart]]:h-[260px] [&>[data-slot=echart]]:aspect-auto sm:[&>[data-slot=echart]]:h-[320px]',
                attrs: {
                  'data-slot': 'echart-region',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'aspect-video w-full',
                    attrs: {
                      'data-slot': 'echart',
                      role: 'img',
                      'aria-label': 'Visitors and signups over 30 days',
                    },
                    children: [
                      {
                        tag: 'div',
                        className: '',
                        attrs: {},
                        children: [
                          {
                            tag: 'img',
                            className: '',
                            attrs: {
                              src: 'data:image/png;base64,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ZmZK81vUzNitvOZWHq3XTx8drh9RHjldzQnlTswXF47yMzDWfLc4AQEEEEAAAQQQ6BUBrhMBBBBAoJMCXdnAOHjw4IVC+dns7Oy9yrHdocHLFGtuW0dr9fKxWt15dCl3Yr5pyyg/A2PNd4sTEEAAAQQQQGBgBLhRBBBAAAEEGhDoygZGrVY7syzLR1fc18OVSuXsFbVVp4uHFsqhoYUy5dOWcgfmCwtH+AqMVd8higgggAACCCCwEQEegwACCCCAwCALdGUDo1qtzutN2aRY3ur1+mmaPK5Yc9t59U3fX46dN31/z41/+gNHqmmess5xbc+eP/1BzFPW8VTXY2Ke8gbO/1c3/Ol/9sUeOHCgzMM1R17z2DWHx3m45shrHrvm8DgP1xx5zWPXHB7n4Zojr3nsmsPjPFxz5DWPXXN4nIdrjrzmsWsOj/NwzZHXPHbN4XEerjnymseuOTzOwzVHXvPYNYfHebjmyGseu+bwOA/XHHnNY9ccHufhmiOveeyaw+M8XHPkNY9dc3ich2uOvOaxaw6P83DNkdc8ds3hcR6uOfKax645PM7DNUde89g1h8d5uObIax675vA4D9ccec1j1xwe5+GaI6957JrD4zxcc+Q1j11zeJyHa4685rFrDo/zcM2R1zx2zeFxHq458prHrjk8zsM1R17z2DWHx3m45shrHrvm8DgP1xx5zWPXHB7n4Zojr3nsmsPjPFxz5DWPXXN4nIdrjrzmsWsOj/NwzZHXPHbN4XEerjnymseuOTzOwzVHXvPYNYfHebjmyGseu+bwOA/XHHnNY9ccHufhmiOveeyaw+M8XHPkNY9dc3ich2uOvOaxaw6P83DNkdc8ds3hcR6uOfKax645PM6jKAqXi7zmcSpq53EeKqUtr3mcitp5nIdKactrHqeidh7noVLa8prHqaidx3molLa85nEqaudxHiqlLa95nIraeZyHSmnLax6nonYe56FS2vKax6moncd5qJS2vOZxKmrncR4qpS2veZyK2nmch0ppy2sep6J2HuehUtrymsepqJ3HeaiUtrzmcSpq53EeKqUtr3mcitp5nIdKactrHqeidh7noVLa8prHqaidx3molLa85nEqaudxHiqlLa95nIraeZyHSmnLax6nonYe56FS2vKax6moncd5qJS2vOZxKmrncR4qpS2veZyK2nmch0ppy2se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',
                              alt: '',
                              width: '1072',
                              height: '320',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'div',
                        className: '',
                        attrs: {},
                        children: [],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className: 'sr-only',
                    attrs: {
                      'data-slot': 'echart-accessible-alternative',
                    },
                    children: [
                      {
                        tag: 'table',
                        className: 'sr-only',
                        attrs: {},
                        children: [
                          {
                            tag: 'caption',
                            className: '',
                            attrs: {},
                            children: ['Chart data'],
                          },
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
                                    className: '',
                                    attrs: {},
                                    children: ['Date'],
                                  },
                                  {
                                    tag: 'th',
                                    className: '',
                                    attrs: {},
                                    children: ['Visitors'],
                                  },
                                  {
                                    tag: 'th',
                                    className: '',
                                    attrs: {},
                                    children: ['Signups'],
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
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['Jun 1'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['820'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['250'],
                                  },
                                ],
                              },
                              {
                                tag: 'tr',
                                className: '',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['Jun 5'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['1140'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['390'],
                                  },
                                ],
                              },
                              {
                                tag: 'tr',
                                className: '',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['Jun 10'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['960'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['320'],
                                  },
                                ],
                              },
                              {
                                tag: 'tr',
                                className: '',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['Jun 15'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['1530'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['570'],
                                  },
                                ],
                              },
                              {
                                tag: 'tr',
                                className: '',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['Jun 20'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['1210'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['430'],
                                  },
                                ],
                              },
                              {
                                tag: 'tr',
                                className: '',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['Jun 25'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['1780'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['680'],
                                  },
                                ],
                              },
                              {
                                tag: 'tr',
                                className: '',
                                attrs: {},
                                children: [
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['Jun 30'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['2040'],
                                  },
                                  {
                                    tag: 'td',
                                    className: '',
                                    attrs: {},
                                    children: ['820'],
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
                tag: 'div',
                className:
                  'mt-3 flex flex-wrap items-center justify-between gap-3 border-t pt-5',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className:
                      'flex items-center gap-5 text-xs text-muted-foreground',
                    attrs: {},
                    children: [
                      {
                        tag: 'span',
                        className: 'flex items-center gap-2',
                        attrs: {},
                        children: [
                          {
                            tag: 'span',
                            className: 'size-2 rounded-full bg-chart-1',
                            attrs: {},
                            children: [],
                          },
                          'Visitors',
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'flex items-center gap-2',
                        attrs: {},
                        children: [
                          {
                            tag: 'span',
                            className: 'size-2 rounded-full bg-chart-2',
                            attrs: {},
                            children: [],
                          },
                          'Signups',
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'a',
                    className:
                      'inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      href: '/charts/area',
                    },
                    children: [
                      'Explore 70 chart examples',
                      {
                        tag: 'img',
                        className: 'lucide lucide-arrow-up-right size-4',
                        attrs: {
                          src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                          alt: '',
                          width: '16',
                          height: '16',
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
        ],
      },
      {
        tag: 'section',
        className: 'mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20',
        attrs: {
          id: 'map-preview',
        },
        children: [
          {
            tag: 'div',
            className: 'mb-8 flex max-w-2xl flex-col gap-3 md:mb-10',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className:
                  'text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl',
                attrs: {},
                children: ['An interactive map, built from parts.'],
              },
              {
                tag: 'p',
                className:
                  'max-w-xl leading-relaxed text-pretty text-muted-foreground',
                attrs: {},
                children: [
                  'A live OpenFreeMap basemap with controls, a route, and named markers. Each layer is composed in the view, with no map API key.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className:
              'relative h-[420px] min-h-64 w-full overflow-hidden bg-muted text-foreground',
            attrs: {
              'data-slot': 'map',
              role: 'region',
              'aria-label': 'Map of central Munich, Germany',
              'data-map-config':
                '{"center":[11.576124,48.137154],"zoom":13,"theme":"light","language":"en"}',
              'data-map-state': 'loading',
            },
            children: [
              {
                tag: 'div',
                className: 'absolute inset-0 maplibregl-map',
                attrs: {
                  'data-slot': 'map-canvas',
                },
                children: [
                  {
                    tag: 'div',
                    className:
                      'maplibregl-canvas-container maplibregl-interactive maplibregl-touch-drag-pan maplibregl-touch-zoom-rotate',
                    attrs: {},
                    children: [
                      {
                        tag: 'img',
                        className: 'maplibregl-canvas',
                        attrs: {
                          src: 'data:image/png;base64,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QqcQIECAAAECBAgQIECAAAECkQXMdkBAgXMAySMECBAgQIAAAQIECBAgEFnAbATqCyhw6u9YQgIECBAgQIAAAQIEfhLwOQECBIILKHCCL8h4BAgQIECAAAECOQRMSYAAAQIEZgoocGbqOpsAAQIECBAgcFzAkwQIECBAgACBhwIKnIc0PiBAgAABAtkEzEuAAAECBAgQIFBVQIFTdbNyESBA4IqAdwgQIECAAAECBAgQCCmgwAm5FkMRyCtgcgIECBAgQIAAAQIECBAYL6DAGW/qxHsC3iZAgAABAgQIECBAgAABAgQ+CRQscD4l9E8CBAgQIECAAAECBAgQIECgoECvSAqcXvuWlgABAgQIECBAgAABAgTeBPxNIJGAAifRsoxKgAABAgQIECBAgEAsAdMQIEBglYACZ5W0ewgQIECAAAECBAh8FfAbAgQIECBwSECBc4jJQwQIECBAgACBqALmIkCAAAECBDoIKHA6bFlGAgQIECDwTMBnBAgQIECAAAEC4QUUOOFXZEACBAjEFzAhAQIECBAgQIAAAQJzBRQ4c32dToDAMQFPESBAgAABAgQIECBAgMATAQXOExwfZRIwKwECBAgQIECAAAECBAgQqCugwHnbrb8JECBAgAABAgQIECBAgACB+gJJEypwki7O2AQIECBAgAABAgQIECCwR8CtBHYIKHB2qLuTAAECBAgQIECAAIHOArITIEDgtIAC5zSZFwgQIECAAAECBAjsFnA/AQIECHQTUOB027i8BAgQIECAAIFfAv4jQIAAAQIEUgkocFKty7AECBAgQCCOgEkIECBAgAABAgTWCShw1lm7iQABAgQ+CvgXAQIECBAgQIAAAQIHBRQ4B6E8RoBARAEzESBAgAABAgQIECBAoIeAAqfHnqV8JOD3BAgQIECAAAECBAgQIEAggYAC5+aSvE6AAAECBAgQIECAAAECBAjUF9idUIGzewPuJ0CAAAECBAgQIECAAIEOAjISuCWgwLnF52UCBAgQIECAAAECBAisEnAPAQKdBRQ4nbcvOwECBAgQIECAQC8BaQkQIEAgrYACJ+3qDE6AAAECBAgQWC/gRgIECBAgQGCPgAJnj7tbCRAgQIBAVwG5CRAgQIAAAQIELggocC6geYUAAQIEdgq4mwABAgQIECBAgEA/AQVOv51LTIAAAQIECBAgQIAAAQIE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OCu13UWAAAECBAgQIECAAAECfwT8RIDAYQEFzmEqDxIgQIAAAQIECBAgEE3APAQIEOgioMDpsmk5CRAgQIAAAQIEvhPwOwIECBAgkEJAgZNiTYYkQIAAAQIE4gqYjAABAgQIECAwX0CBM9/YDQQIECBA4LmATwkQIECAAAECBAj8IKDA+QHIxwQIEMggYEYCBAgQIECAAAECBGoLKHBq71c6AkcFPEeAAAECBAgQIECAAAECgQUUOIGXk2s00xIgQIAAAQIECBAgQIAAAQKzBOIUOLMSOpcAAQIECBAgQIAAAQIECBCII2CSSwIKnEtsXiJAgAABAgQIECBAgACBXQLuJdBRQIHTcesyEyBAgAABAgQIEOgtID0BAgTSCShw0q3MwAQIECBAgAABAvsFTECAAAECBNYKKHDWeruNAAECBAgQIPAq4E8CBAgQIECAwAkBBc4JLI8SIECAAIFIAmYhQIAAAQIECBDoI6DA6bNrSQkQIPBZwL8JECBAgAABAgQIEEgioMBJsihjEogpYCoCBAgQIECAAAECBAgQWCGgwFmh7I7HAj4hQIAAAQIECBAgQIAAAQIEfhRIX+D8mNADBAgQIECAAAECBAgQIECAQHqB7gEUON2/AfITIECAAAECBAgQIECgh4CUBFILKHBSr8/wBAgQIECAAAECBAisE3ATAQIE9gkocPbZu5kAAQIECBAgQKCbgLwECBAgQOCigALnIpzXCBAgQIAAAQI7BNxJgAABAgQI9BRQ4PTcu9QECBAg0FdAcgIECBAgQIAAgYQCCpyESzMyAQIE9gq4nQABAgQIECBAgACB1QIKnNXi7iNA4OWFAQECBAgQIECAAAECBAicElDgnOLycBQBcxAgQIAAAQIECBAgQIAAgU4CXQucTjuWlQABAgQIECBAgAABAgQIdBUok1uBU2aVghAgQIAAAQIECBAgQIDAeAEnEoghoMCJsQdTECBAgAABAgQIECBQVUAuAgQIDBBQ4AxAdAQBAgQIECBAgACBmQLOJkCAAAECChzfAQIECBAgQIBAfQEJCRAgQIAAgeQCCpzkCzQ+AQIECBBYI+AWAgQIECBAgACBnQIKnJ367iZAgEAnAVkJECBAgAABAgQIELgsoMC5TOdFAgRWC7iPAAECBAgQIECAAAECXQUUOF033zO31AQIECBAgAABAgQIECBAIKWAAufU2jxMgAABAgQIECBAgAABAgQI1BeIl1CBE28nJiJAgAABAgQIECBAgACB7ALmJzBYQIEzGNRxBAgQIECAAAECBAgQGCHgDAIECLwXUOC81/AzAQIECBAgQIAAgToCkhAgQIBAIQEFTqFlikKAAAECBAgQGCvgNAIECBAgQCCKgAInyibMQYAAAQIEKgrIRIAAAQIECBAgMERAgTOE0SEECBAgMEvAuQQIECBAgAABAgQIvLwocHwLCBCoLiAfAQIECBAgQIAAAQIE0gsocNKvUID5Am4gQIAAAQIECBAgQIAAAQJ7BRQ4K/zdQYAAAQIECBAgQIAAAQIECNQXmJhQgTMR19EECBAgQIAAAQIECBAgQOCMgGcJPBJQ4DyS8XsCBAgQIECAAAECBAjkEzAxAQJFBRQ4RRcrFgECBAgQIECAAIFrAt4iQIAAgYgCCpyIWzETAQIECBAgQCCzgNkJECBAgACB4QIKnOGkDiRAgAABAgTuCnifAAECBAgQIEDgo4AC56OHfxEgQIBADQEpCBAgQIAAAQIECJQSUOCUWqcwBAiME3ASAQIECBAgQIAAAQIE4ggocOLswiTVBOQhQIAAAQIECBAgQIAAAQKDBBQ4gyBnHONMAgQIECBAgAABAgQIECBAoL7AkYQKnCNKniFAgAABAgQIECBAgAABAnEFTNZAQIHTYMkiEiBAgAABAgQIECBA4LmATwkQiC6gwIm+IfMRIECAAAECBAgQyCBgRgIECBCYKqDAmcrrcAIECBAgQIAAgaMCniNAgAABAgQeCyhwHtv4hAABAgQIEMglYFoCBAgQIECAQFkBBU7Z1QpGgAABAucFvEGAAAECBAgQIEAgpoACJ+ZeTEWAQFYBcxMgQIAAAQIECBAgQGCCgAJnAqojCdwR8C4BAgQIECBAgAABAgQIEPgsoMD5LJL/3xIQIECAAAECBAgQIECAAAECxQS+KXCKJRSHAAECBAgQIECAAAECBAgQ+EbArzIJKHAybcusBAgQIECAAAECBAgQiCRgFgIElgkocJZRu4gAAQIECBAgQIAAgc8C/k2AAAECxwQUOMecPEWAAAECBAgQIBBTwFQECBAgQKCFgAKnxZqFJECAAAECBB4L+IQAAQIECBAgEF9AgRN/RyYkQIAAgegC5iNAgAABAgQIECAwWUCBMxnY8QQIEDgi4BkCBAgQIECAAAECBAg8E1DgPNPxGYE8AiYlQIAAAQIECBAgQIAAgcICCpzCyz0XzdMECBAgQIAAAQIECBAgQIBAVIFxBU7UhOYiQIAAAQIECBAgQIAAAQIExgk4aYuAAmcLu0sJECBAgAABAgQIECDQV0ByAgTOCyhwzpt5gwABAgQIECBAgACBvQJuJ0CAQJ6YnikAAArlSURBVDsBBU67lQtMgAABAgQIECDw8sKAAAECBAjkElDg5NqXaQkQIECAAIEoAuYgQIAAAQIECCwUUOAsxHYVAQIECBB4L+BnAgQIECBAgAABAkcFFDhHpTxHgACBeAImIkCAAAECBAgQIECgiYACp8mixSTwvYDfEiBAgAABAgQIECBAgEAGAQVOhi1FntFsBAgQIECAAAECBAgQIECAwHSB7QXO9IQuIECAAAECBAgQIECAAAECBLYLGOCegALnnp+3CRAgQIAAAQIECBAgQGCNgFsItBZQ4LRev/AECBAgQIAAAQIEOgnISoAAgbwCCpy8uzM5AQIECBAgQIDAagH3ESBAgACBTQIKnE3wriVAgAABAgR6CkhNgAABAgQIELgioMC5ouYdAgQIECCwT8DNBAgQIECAAAECDQUUOA2XLjIBAt0F5CdAgAABAgQIECBAIJuAAifbxsxLIIKAGQgQIECAAAECBAgQIEBgqYACZym3y94E/E2AAAECBAgQIECAAAECBAgcF8ha4BxP6EkCBAgQIECAAAECBAgQIEAgq4C5/xFQ4PwD4S8CBAgQIECAAAECBAgQqCggE4EaAgqcGnuUggABAgQIECBAgACBWQLOJUCAQAABBU6AJRiBAAECBAgQIECgtoB0BAgQIEDgroAC566g9wkQIECAAAEC8wXcQIAAAQIECDQXUOA0/wKIT4AAAQJdBOQkQIAAAQIECBDILKDAybw9sxMgQGClgLsIECBAgAABAgQIENgmoMDZRu9iAv0EJCZAgAABAgQIECBAgACBawIKnGtu3toj4FYCBAgQIECAAAECBAgQINBSoFmB03LHQhMgQIAAAQIECBAgQIAAgWYC9eIqcOrtVCICBAgQIECAAAECBAgQuCvgfQLBBBQ4wRZiHAIECBAgQIAAAQIEaghIQYAAgZECCpyRms4iQIAAAQIECBAgME7ASQQIECBA4LeAAuc3hR8IECBAgAABAtUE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',
                          alt: '',
                          width: '1136',
                          height: '420',
                        },
                        children: [],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className: 'maplibregl-control-container',
                    attrs: {},
                    children: [
                      {
                        tag: 'div',
                        className: 'maplibregl-ctrl-top-left ',
                        attrs: {},
                        children: [],
                      },
                      {
                        tag: 'div',
                        className: 'maplibregl-ctrl-top-right ',
                        attrs: {},
                        children: [],
                      },
                      {
                        tag: 'div',
                        className: 'maplibregl-ctrl-bottom-left ',
                        attrs: {},
                        children: [],
                      },
                      {
                        tag: 'div',
                        className: 'maplibregl-ctrl-bottom-right ',
                        attrs: {},
                        children: [
                          {
                            tag: 'details',
                            className:
                              'maplibregl-ctrl maplibregl-ctrl-attrib maplibregl-attrib-empty',
                            attrs: {},
                            children: [
                              {
                                tag: 'summary',
                                className: 'maplibregl-ctrl-attrib-button',
                                attrs: {
                                  title: 'Toggle attribution',
                                  'aria-label': 'Toggle attribution',
                                },
                                children: [],
                              },
                              {
                                tag: 'div',
                                className: 'maplibregl-ctrl-attrib-inner',
                                attrs: {},
                                children: [],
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
                tag: 'div',
                className:
                  'absolute z-20 flex flex-col overflow-hidden rounded-lg bg-background text-foreground shadow-md',
                attrs: {
                  'data-slot': 'map-controls',
                  'data-map-controls-config':
                    '{"position":"top-right","showFullscreen":true,"language":"en"}',
                  role: 'group',
                  'aria-label': 'Map controls',
                },
                children: [
                  {
                    tag: 'button',
                    className:
                      'flex min-h-10 min-w-10 items-center justify-center px-2 text-lg font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:opacity-50 [&[hidden]]:hidden',
                    attrs: {
                      'data-map-action': 'zoom-in',
                      'aria-label': 'Zoom in',
                      type: 'button',
                      title: 'Zoom in',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: '',
                        attrs: {
                          'aria-hidden': 'true',
                        },
                        children: ['+'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex min-h-10 min-w-10 items-center justify-center px-2 text-lg font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:opacity-50 [&[hidden]]:hidden',
                    attrs: {
                      'data-map-action': 'zoom-out',
                      'aria-label': 'Zoom out',
                      type: 'button',
                      title: 'Zoom out',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: '',
                        attrs: {
                          'aria-hidden': 'true',
                        },
                        children: ['−'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex min-h-10 min-w-10 items-center justify-center px-2 text-lg font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:opacity-50 [&[hidden]]:hidden',
                    attrs: {
                      'data-map-action': 'north',
                      'aria-label': 'Reset north',
                      type: 'button',
                      title: 'Reset north',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: '',
                        attrs: {
                          'aria-hidden': 'true',
                        },
                        children: ['↑'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex min-h-10 min-w-10 items-center justify-center px-2 text-lg font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:opacity-50 [&[hidden]]:hidden',
                    attrs: {
                      'data-map-action': 'fullscreen',
                      'aria-label': 'Toggle fullscreen',
                      type: 'button',
                      title: 'Toggle fullscreen',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: '',
                        attrs: {
                          'aria-hidden': 'true',
                        },
                        children: ['⛶'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: '',
                attrs: {
                  'data-slot': 'map-layer',
                  'data-map-layer':
                    '{"id":"landing-munich-route","source":{"type":"geojson","data":{"type":"Feature","properties":{},"geometry":{"type":"LineString","coordinates":[[11.576124,48.137154],[11.577248,48.142751]]}}},"layers":[{"id":"landing-munich-route-line","type":"line","source":"landing-munich-route","layout":{"line-cap":"round","line-join":"round"},"paint":{"line-color":"#0f766e","line-width":4,"line-opacity":0.85}}],"interactive":false}',
                },
                children: [],
              },
              {
                tag: 'button',
                className:
                  'group absolute z-10 flex min-h-10 min-w-10 -translate-x-1/2 -translate-y-1/2 touch-none items-center justify-center border-0 bg-transparent p-0 text-foreground focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-ring',
                attrs: {
                  'data-slot': 'map-marker',
                  'data-map-marker-id': 'landing-marienplatz',
                  'data-map-coordinate': '[11.576124,48.137154]',
                  'data-map-draggable': 'false',
                  'aria-label': 'Marienplatz, Munich',
                  type: 'button',
                },
                children: [
                  {
                    tag: 'span',
                    className:
                      'flex size-6 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground shadow-md ring-2 ring-background',
                    attrs: {},
                    children: ['1'],
                  },
                  {
                    tag: 'span',
                    className:
                      'pointer-events-none absolute bottom-full mb-1 hidden whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs text-popover-foreground shadow-md group-hover:block group-focus-visible:block',
                    attrs: {
                      role: 'tooltip',
                    },
                    children: ['Marienplatz'],
                  },
                ],
              },
              {
                tag: 'button',
                className:
                  'group absolute z-10 flex min-h-10 min-w-10 -translate-x-1/2 -translate-y-1/2 touch-none items-center justify-center border-0 bg-transparent p-0 text-foreground focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-ring',
                attrs: {
                  'data-slot': 'map-marker',
                  'data-map-marker-id': 'landing-odeonsplatz',
                  'data-map-coordinate': '[11.577248,48.142751]',
                  'data-map-draggable': 'false',
                  'aria-label': 'Odeonsplatz, Munich',
                  type: 'button',
                },
                children: [
                  {
                    tag: 'span',
                    className:
                      'flex size-6 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground shadow-md ring-2 ring-background',
                    attrs: {},
                    children: ['2'],
                  },
                  {
                    tag: 'span',
                    className:
                      'pointer-events-none absolute bottom-full mb-1 hidden whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs text-popover-foreground shadow-md group-hover:block group-focus-visible:block',
                    attrs: {
                      role: 'tooltip',
                    },
                    children: ['Odeonsplatz'],
                  },
                ],
              },
              {
                tag: 'div',
                className:
                  'absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-background/95 p-6 text-sm text-muted-foreground [&[hidden]]:hidden',
                attrs: {
                  'data-slot': 'map-status',
                  role: 'status',
                },
                children: [
                  {
                    tag: 'span',
                    className: '',
                    attrs: {
                      'data-slot': 'map-status-text',
                    },
                    children: ['Loading map…'],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex min-h-10 min-w-10 items-center justify-center px-2 text-lg font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:opacity-50 [&[hidden]]:hidden',
                    attrs: {
                      'data-map-action': 'retry',
                      type: 'button',
                    },
                    children: ['Retry'],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className:
              'flex flex-wrap items-center justify-between gap-x-6 gap-y-2',
            attrs: {},
            children: [
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['Pan, zoom, or focus a marker with your keyboard.'],
              },
              {
                tag: 'div',
                className: 'flex items-center gap-5',
                attrs: {},
                children: [
                  {
                    tag: 'a',
                    className:
                      'inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      href: '/docs/components/map',
                    },
                    children: [
                      'Explore map docs',
                      {
                        tag: 'img',
                        className: 'lucide lucide-arrow-up-right size-4',
                        attrs: {
                          src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.556%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                          alt: '',
                          width: '16',
                          height: '16',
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
        ],
      },
      {
        tag: 'section',
        className: 'mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20',
        attrs: {
          id: 'get-started',
        },
        children: [
          {
            tag: 'div',
            className:
              'grid items-center gap-8 rounded-2xl bg-muted/40 p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr]',
            attrs: {},
            children: [
              {
                tag: 'div',
                className: 'grid gap-4',
                attrs: {},
                children: [
                  {
                    tag: 'h2',
                    className:
                      'text-2xl font-semibold tracking-tight text-balance sm:text-3xl',
                    attrs: {},
                    children: ['Take it from here.'],
                  },
                  {
                    tag: 'p',
                    className:
                      'max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground',
                    attrs: {},
                    children: [
                      'Add a component. Read the source. Make it your own. The next interface is yours to build.',
                    ],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-3',
                    attrs: {},
                    children: [
                      {
                        tag: 'a',
                        className:
                          "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-primary text-primary-foreground hover:bg-primary/80 gap-1.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-10 rounded-full px-5",
                        attrs: {
                          'data-slot': 'button',
                          'data-variant': 'default',
                          'data-size': 'default',
                          href: '/docs/components/button',
                        },
                        children: [
                          {
                            tag: 'span',
                            className: '',
                            attrs: {
                              'data-slot': 'button-content',
                            },
                            children: [
                              'Get started',
                              {
                                tag: 'img',
                                className: 'lucide lucide-arrow-right size-4',
                                attrs: {
                                  src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.985%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-right%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M5%2012h14%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22m12%205%207%207-7%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                  alt: '',
                                  width: '16',
                                  height: '16',
                                  'aria-hidden': 'true',
                                },
                                children: [],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        tag: 'a',
                        className:
                          "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 gap-1.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-10 rounded-full px-5",
                        attrs: {
                          'data-slot': 'button',
                          'data-variant': 'ghost',
                          'data-size': 'default',
                          href: '/create',
                        },
                        children: [
                          {
                            tag: 'span',
                            className: '',
                            attrs: {
                              'data-slot': 'button-content',
                            },
                            children: ['Choose a theme'],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className:
                  'min-w-0 rounded-xl bg-background p-5 shadow-[0_0_0_1px_var(--border)]',
                attrs: {},
                children: [
                  {
                    tag: 'div',
                    className: 'mb-4 flex items-center justify-between',
                    attrs: {},
                    children: [
                      {
                        tag: 'span',
                        className: 'font-mono text-xs text-muted-foreground',
                        attrs: {},
                        children: ['Terminal'],
                      },
                      {
                        tag: 'span',
                        className:
                          'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80',
                        attrs: {
                          'data-slot': 'badge',
                          'data-variant': 'secondary',
                        },
                        children: ['registry available'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className: 'flex items-start gap-3',
                    attrs: {},
                    children: [
                      {
                        tag: 'span',
                        className: 'font-mono text-sm text-muted-foreground',
                        attrs: {},
                        children: ['$'],
                      },
                      {
                        tag: 'code',
                        className:
                          'min-w-0 flex-1 font-mono text-xs leading-6 break-words sm:text-sm',
                        attrs: {},
                        children: [
                          'npx --yes shadcn@latest add Potti1234/creaseui/button --yes',
                        ],
                      },
                      {
                        tag: 'button',
                        className:
                          "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-9",
                        attrs: {
                          'data-slot': 'button',
                          'data-state': 'idle',
                          'aria-label': 'Copy install command',
                          'data-variant': 'ghost',
                          'data-size': 'icon',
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
                                className: 'lucide lucide-copy size-4',
                                attrs: {
                                  src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.145%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-copy%20size-4%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Crect%20height%3D%2214%22%20rx%3D%222%22%20ry%3D%222%22%20width%3D%2214%22%20x%3D%228%22%20y%3D%228%22%3E%3C%2Frect%3E%3Cpath%20d%3D%22M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
                                  alt: '',
                                  width: '16',
                                  height: '16',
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
                    tag: 'p',
                    className:
                      'mt-4 border-t pt-4 text-xs leading-relaxed text-muted-foreground',
                    attrs: {},
                    children: [
                      'MIT licensed. Source in your project. Built on Effect UI.',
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
    className:
      'mx-auto grid w-full max-w-[1200px] gap-8 px-4 py-14 md:grid-cols-[1fr_1.5fr] md:px-8 md:py-20',
    attrs: {},
    children: [
      {
        tag: 'div',
        className: 'max-w-sm',
        attrs: {},
        children: [
          {
            tag: 'h2',
            className: 'text-2xl font-semibold tracking-tight sm:text-3xl',
            attrs: {},
            children: ['A few practical things.'],
          },
          {
            tag: 'p',
            className: 'mt-3 text-sm leading-relaxed text-muted-foreground',
            attrs: {},
            children: ['The details before you get started.'],
          },
        ],
      },
      {
        tag: 'div',
        className: '',
        attrs: {},
        children: [
          {
            tag: 'details',
            className: 'group border-b border-border py-5 first:pt-0',
            attrs: {},
            children: [
              {
                tag: 'summary',
                className:
                  'flex min-h-10 cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden',
                attrs: {},
                children: [
                  'Do I need React?',
                  {
                    tag: 'span',
                    className:
                      'text-lg font-normal text-muted-foreground transition-transform group-open:rotate-45',
                    attrs: {
                      'aria-hidden': 'true',
                    },
                    children: ['+'],
                  },
                ],
              },
              {
                tag: 'p',
                className:
                  'max-w-lg pt-3 text-sm leading-relaxed text-pretty text-muted-foreground',
                attrs: {},
                children: [
                  'Crease UI is built for Effect UI. Its components use Effect UI models, messages, and view functions.',
                ],
              },
            ],
          },
          {
            tag: 'details',
            className: 'group border-b border-border py-5 first:pt-0',
            attrs: {},
            children: [
              {
                tag: 'summary',
                className:
                  'flex min-h-10 cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden',
                attrs: {},
                children: [
                  'Can I use my shadcn theme?',
                  {
                    tag: 'span',
                    className:
                      'text-lg font-normal text-muted-foreground transition-transform group-open:rotate-45',
                    attrs: {
                      'aria-hidden': 'true',
                    },
                    children: ['+'],
                  },
                ],
              },
              {
                tag: 'p',
                className:
                  'max-w-lg pt-3 text-sm leading-relaxed text-pretty text-muted-foreground',
                attrs: {},
                children: [
                  'Yes. Crease uses the same CSS token contract, including --background, --primary, and --radius.',
                ],
              },
            ],
          },
          {
            tag: 'details',
            className: 'group border-b border-border py-5 first:pt-0',
            attrs: {},
            children: [
              {
                tag: 'summary',
                className:
                  'flex min-h-10 cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden',
                attrs: {},
                children: [
                  'Where does accessibility come from?',
                  {
                    tag: 'span',
                    className:
                      'text-lg font-normal text-muted-foreground transition-transform group-open:rotate-45',
                    attrs: {
                      'aria-hidden': 'true',
                    },
                    children: ['+'],
                  },
                ],
              },
              {
                tag: 'p',
                className:
                  'max-w-lg pt-3 text-sm leading-relaxed text-pretty text-muted-foreground',
                attrs: {},
                children: [
                  'Effect UI provides the headless behavior, keyboard navigation, focus management, and ARIA attributes. Crease adds the styling.',
                ],
              },
            ],
          },
          {
            tag: 'details',
            className: 'group border-b border-border py-5 first:pt-0',
            attrs: {},
            children: [
              {
                tag: 'summary',
                className:
                  'flex min-h-10 cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden',
                attrs: {},
                children: [
                  'Is it free to use?',
                  {
                    tag: 'span',
                    className:
                      'text-lg font-normal text-muted-foreground transition-transform group-open:rotate-45',
                    attrs: {
                      'aria-hidden': 'true',
                    },
                    children: ['+'],
                  },
                ],
              },
              {
                tag: 'p',
                className:
                  'max-w-lg pt-3 text-sm leading-relaxed text-pretty text-muted-foreground',
                attrs: {},
                children: [
                  'The components and registry source are MIT licensed. Crease UI is an independent project, with credit to shadcn/ui.',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    tag: 'footer',
    className: 'border-t',
    attrs: {},
    children: [
      {
        tag: 'div',
        className:
          'text-muted-foreground mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-10 text-sm md:px-8',
        attrs: {},
        children: [
          {
            tag: 'span',
            className: '',
            attrs: {},
            children: ['crease/ui — the visible layer.'],
          },
          {
            tag: 'div',
            className: 'flex flex-wrap items-center gap-4',
            attrs: {},
            children: [
              {
                tag: 'a',
                className: 'hover:text-foreground',
                attrs: {
                  href: 'https://effect.website',
                },
                children: ['effect.website'],
              },
              {
                tag: 'span',
                className: '',
                attrs: {},
                children: ['MIT'],
              },
              {
                tag: 'a',
                className: 'font-mono hover:text-foreground',
                attrs: {
                  'aria-label': 'Source revision ee9045a',
                  href: 'https://github.com/Potti1234/creaseui/commit/ee9045a033edf7f100c5e3fc444db8d1ec4a6e4e',
                },
                children: ['source ee9045a'],
              },
              {
                tag: 'span',
                className: '',
                attrs: {},
                children: [
                  'Credits: shadcn/ui · Astryx · Effect UI · Apache ECharts · Lucide · Hugeicons · Tabler · Phosphor · Remix Icon',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]
