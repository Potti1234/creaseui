// Generated from the Foldkit blocks gallery initial render. Do not edit manually.
import type { SerializedNode } from './tutorial-static'

export const blocksDom: readonly SerializedNode[] = [
  {
    tag: 'div',
    className: 'flex flex-col items-start gap-4',
    attrs: {},
    children: [
      {
        tag: 'h1',
        className:
          'max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-balance xl:text-5xl',
        attrs: {},
        children: ['Building Blocks for Foldkit'],
      },
      {
        tag: 'p',
        className:
          'max-w-3xl text-base text-pretty text-muted-foreground sm:text-lg',
        attrs: {},
        children: [
          'Complete sidebars, dashboards and login layouts. Explore the same blocks in Tailwind or StyleX, with live previews you can open full screen.',
        ],
      },
    ],
  },
  {
    tag: 'div',
    className:
      'flex flex-wrap items-center justify-between gap-4 border-b pb-3',
    attrs: {},
    children: [
      {
        tag: 'div',
        className: 'flex flex-wrap gap-1',
        attrs: {
          role: 'group',
          'aria-label': 'Block categories',
        },
        children: [
          {
            tag: 'button',
            className:
              'min-h-9 rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring bg-muted text-foreground',
            attrs: {
              'aria-pressed': 'true',
              type: 'button',
            },
            children: ['All blocks'],
          },
          {
            tag: 'button',
            className:
              'min-h-9 rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring text-muted-foreground hover:text-foreground',
            attrs: {
              'aria-pressed': 'false',
              type: 'button',
            },
            children: ['Dashboards'],
          },
          {
            tag: 'button',
            className:
              'min-h-9 rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring text-muted-foreground hover:text-foreground',
            attrs: {
              'aria-pressed': 'false',
              type: 'button',
            },
            children: ['Sidebars'],
          },
          {
            tag: 'button',
            className:
              'min-h-9 rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring text-muted-foreground hover:text-foreground',
            attrs: {
              'aria-pressed': 'false',
              type: 'button',
            },
            children: ['Authentication'],
          },
          {
            tag: 'button',
            className:
              'min-h-9 rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring text-muted-foreground hover:text-foreground',
            attrs: {
              'aria-pressed': 'false',
              type: 'button',
            },
            children: ['Tables'],
          },
        ],
      },
      {
        tag: 'a',
        className:
          'inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline',
        attrs: {
          href: '/blocks-stylex/table',
        },
        children: [
          'Table playground',
          {
            tag: 'img',
            className: 'lucide lucide-arrow-up-right size-[1em]',
            attrs: {
              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22oklch(0.145%200%200)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20lucide-arrow-up-right%20size-%5B1em%5D%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M7%207h10v10%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2017%2017%207%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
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
    tag: 'p',
    className: 'text-sm text-muted-foreground',
    attrs: {
      role: 'status',
    },
    children: ['34 blocks · Tailwind'],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'dashboard-01',
      id: 'dashboard-01',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['dashboard-01'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'A dashboard with sidebar, charts and a document table.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for dashboard-01',
                  'data-code-toggle': 'dashboard-01',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open dashboard-01 in Tailwind',
                  href: '/blocks/preview/tailwind--dashboard-01',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--dashboard-01',
          title: 'dashboard-01 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-executive-summary',
      id: 'creaseui-executive-summary',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-executive-summary'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'An executive scorecard with objectives, trends and insights.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-executive-summary',
                  'data-code-toggle': 'creaseui-executive-summary',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-executive-summary in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-executive-summary',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-executive-summary',
          title: 'creaseui-executive-summary — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-cohort-funnel',
      id: 'creaseui-cohort-funnel',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-cohort-funnel'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'An acquisition funnel with conversion trends and cohort retention.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-cohort-funnel',
                  'data-code-toggle': 'creaseui-cohort-funnel',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-cohort-funnel in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-cohort-funnel',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-cohort-funnel',
          title: 'creaseui-cohort-funnel — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-project-status',
      id: 'creaseui-project-status',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-project-status'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'Project milestones, progress, workstreams and risks.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-project-status',
                  'data-code-toggle': 'creaseui-project-status',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-project-status in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-project-status',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-project-status',
          title: 'creaseui-project-status — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-service-monitoring',
      id: 'creaseui-service-monitoring',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-service-monitoring'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'Service health, traffic metrics and active alerts.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-service-monitoring',
                  'data-code-toggle': 'creaseui-service-monitoring',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-service-monitoring in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-service-monitoring',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-service-monitoring',
          title: 'creaseui-service-monitoring — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-incident-console',
      id: 'creaseui-incident-console',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-incident-console'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'An incident table with a dedicated inspector panel.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-incident-console',
                  'data-code-toggle': 'creaseui-incident-console',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-incident-console in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-incident-console',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-incident-console',
          title: 'creaseui-incident-console — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-kanban-board',
      id: 'creaseui-kanban-board',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-kanban-board'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'Four status lanes of task cards under a shared sprint toolbar.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-kanban-board',
                  'data-code-toggle': 'creaseui-kanban-board',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-kanban-board in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-kanban-board',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-kanban-board',
          title: 'creaseui-kanban-board — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-inbox-table',
      id: 'creaseui-inbox-table',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-inbox-table'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'A mail queue that indexes a reading pane with a live reply composer.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-inbox-table',
                  'data-code-toggle': 'creaseui-inbox-table',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-inbox-table in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-inbox-table',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-inbox-table',
          title: 'creaseui-inbox-table — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-order-detail',
      id: 'creaseui-order-detail',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-order-detail'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'A single record with line items, totals and an activity rail.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-order-detail',
                  'data-code-toggle': 'creaseui-order-detail',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-order-detail in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-order-detail',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-order-detail',
          title: 'creaseui-order-detail — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-checkout-form',
      id: 'creaseui-checkout-form',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-checkout-form'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'A sectioned checkout form beside an order summary that recalculates.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-checkout-form',
                  'data-code-toggle': 'creaseui-checkout-form',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-checkout-form in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-checkout-form',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-checkout-form',
          title: 'creaseui-checkout-form — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-data-dashboard',
      id: 'creaseui-data-dashboard',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-data-dashboard'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'Sparkline tiles with period-over-period deltas and segment breakdowns.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-data-dashboard',
                  'data-code-toggle': 'creaseui-data-dashboard',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-data-dashboard in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-data-dashboard',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-data-dashboard',
          title: 'creaseui-data-dashboard — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'creaseui-card-grid',
      id: 'creaseui-card-grid',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['creaseui-card-grid'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'A browsable catalog grid with search, filter tabs and a real empty state.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for creaseui-card-grid',
                  'data-code-toggle': 'creaseui-card-grid',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open creaseui-card-grid in Tailwind',
                  href: '/blocks/preview/tailwind--creaseui-card-grid',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--creaseui-card-grid',
          title: 'creaseui-card-grid — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'tablecn',
      id: 'tablecn',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['tablecn'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  "sadmann7/tablecn's data table with a diceui-style action bar for row multi-select.",
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for tablecn',
                  'data-code-toggle': 'tablecn',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open tablecn in Tailwind',
                  href: '/blocks/preview/tailwind--tablecn',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--tablecn',
          title: 'tablecn — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'tablecn-grid',
      id: 'tablecn-grid',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['tablecn-grid'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ["sadmann7/tablecn's editable data grid."],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for tablecn-grid',
                  'data-code-toggle': 'tablecn-grid',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open tablecn-grid in Tailwind',
                  href: '/blocks/preview/tailwind--tablecn-grid',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--tablecn-grid',
          title: 'tablecn-grid — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'chart-analytics-dashboard',
      id: 'chart-analytics-dashboard',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['chart-analytics-dashboard'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'An analytics dashboard with six Apache ECharts visualizations.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for chart-analytics-dashboard',
                  'data-code-toggle': 'chart-analytics-dashboard',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open chart-analytics-dashboard in Tailwind',
                  href: '/blocks/preview/tailwind--chart-analytics-dashboard',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--chart-analytics-dashboard',
          title: 'chart-analytics-dashboard — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-01',
      id: 'sidebar-01',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-01'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'A simple sidebar with navigation grouped by section.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-01',
                  'data-code-toggle': 'sidebar-01',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-01 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-01',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-01',
          title: 'sidebar-01 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-02',
      id: 'sidebar-02',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-02'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar with collapsible sections.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-02',
                  'data-code-toggle': 'sidebar-02',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-02 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-02',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-02',
          title: 'sidebar-02 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-03',
      id: 'sidebar-03',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-03'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar with submenus.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-03',
                  'data-code-toggle': 'sidebar-03',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-03 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-03',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-03',
          title: 'sidebar-03 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-04',
      id: 'sidebar-04',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-04'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A floating sidebar with submenus.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-04',
                  'data-code-toggle': 'sidebar-04',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-04 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-04',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-04',
          title: 'sidebar-04 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-05',
      id: 'sidebar-05',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-05'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar with collapsible submenus.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-05',
                  'data-code-toggle': 'sidebar-05',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-05 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-05',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-05',
          title: 'sidebar-05 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-06',
      id: 'sidebar-06',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-06'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar with submenus as dropdowns.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-06',
                  'data-code-toggle': 'sidebar-06',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-06 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-06',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-06',
          title: 'sidebar-06 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-07',
      id: 'sidebar-07',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-07'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar that collapses to icons.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-07',
                  'data-code-toggle': 'sidebar-07',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-07 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-07',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-07',
          title: 'sidebar-07 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-08',
      id: 'sidebar-08',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-08'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['An inset sidebar with secondary navigation.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-08',
                  'data-code-toggle': 'sidebar-08',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-08 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-08',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-08',
          title: 'sidebar-08 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-09',
      id: 'sidebar-09',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-09'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['Collapsible nested sidebars.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-09',
                  'data-code-toggle': 'sidebar-09',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-09 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-09',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-09',
          title: 'sidebar-09 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-10',
      id: 'sidebar-10',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-10'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar in a popover.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-10',
                  'data-code-toggle': 'sidebar-10',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-10 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-10',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-10',
          title: 'sidebar-10 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-11',
      id: 'sidebar-11',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-11'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar with a collapsible file tree.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-11',
                  'data-code-toggle': 'sidebar-11',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-11 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-11',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-11',
          title: 'sidebar-11 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-12',
      id: 'sidebar-12',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-12'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar with a calendar.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-12',
                  'data-code-toggle': 'sidebar-12',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-12 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-12',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-12',
          title: 'sidebar-12 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-13',
      id: 'sidebar-13',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-13'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar in a dialog.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-13',
                  'data-code-toggle': 'sidebar-13',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-13 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-13',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-13',
          title: 'sidebar-13 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-14',
      id: 'sidebar-14',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-14'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar on the right.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-14',
                  'data-code-toggle': 'sidebar-14',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-14 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-14',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-14',
          title: 'sidebar-14 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-15',
      id: 'sidebar-15',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-15'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A left and right sidebar.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-15',
                  'data-code-toggle': 'sidebar-15',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-15 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-15',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-15',
          title: 'sidebar-15 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'sidebar-16',
      id: 'sidebar-16',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['sidebar-16'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A sidebar with a sticky site header.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for sidebar-16',
                  'data-code-toggle': 'sidebar-16',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open sidebar-16 in Tailwind',
                  href: '/blocks/preview/tailwind--sidebar-16',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--sidebar-16',
          title: 'sidebar-16 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'app-shell-01',
      id: 'app-shell-01',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['app-shell-01'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: [
                  'An app shell with a top navigation, sidebar and elevated content.',
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for app-shell-01',
                  'data-code-toggle': 'app-shell-01',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open app-shell-01 in Tailwind',
                  href: '/blocks/preview/tailwind--app-shell-01',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--app-shell-01',
          title: 'app-shell-01 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'login-03',
      id: 'login-03',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['login-03'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A centered login form on a muted background.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for login-03',
                  'data-code-toggle': 'login-03',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open login-03 in Tailwind',
                  href: '/blocks/preview/tailwind--login-03',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--login-03',
          title: 'login-03 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
  {
    tag: 'section',
    className: 'flex scroll-mt-20 flex-col gap-3',
    attrs: {
      'data-block': 'login-04',
      id: 'login-04',
    },
    children: [
      {
        tag: 'div',
        className: 'flex items-center justify-between gap-4',
        attrs: {},
        children: [
          {
            tag: 'div',
            className: 'flex min-w-0 flex-col gap-1',
            attrs: {},
            children: [
              {
                tag: 'h2',
                className: 'text-sm font-semibold',
                attrs: {},
                children: ['login-04'],
              },
              {
                tag: 'p',
                className: 'text-sm text-muted-foreground',
                attrs: {},
                children: ['A split login layout with a form and image panel.'],
              },
            ],
          },
          {
            tag: 'div',
            className: 'flex shrink-0 items-center gap-2',
            attrs: {},
            children: [
              {
                tag: 'button',
                className:
                  'inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring bg-background hover:bg-accent',
                attrs: {
                  'aria-pressed': 'false',
                  'aria-label': 'View code for login-04',
                  'data-code-toggle': 'login-04',
                  type: 'button',
                },
                children: ['Code'],
              },
              {
                tag: 'a',
                className:
                  'inline-flex h-9 shrink-0 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                attrs: {
                  target: '_blank',
                  'aria-label': 'Open login-04 in Tailwind',
                  href: '/blocks/preview/tailwind--login-04',
                  rel: 'noopener noreferrer',
                },
                children: [
                  'Open',
                  {
                    tag: 'img',
                    className: 'lucide lucide-arrow-up-right size-4',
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
      {
        tag: 'iframe',
        className: 'h-[800px] w-full rounded-xl border bg-background',
        attrs: {
          loading: 'lazy',
          src: '/blocks/preview/tailwind--login-04',
          title: 'login-04 — Tailwind preview',
        },
        children: [],
      },
    ],
  },
]
