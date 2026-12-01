// Generated from Foldkit Create theme panel variants. Do not edit manually.
import type { SerializedNode } from './tutorial-static'

export const createSectionDom: Readonly<Record<string, SerializedNode>> = {
  tokens: {
    tag: 'aside',
    className:
      'bg-card text-card-foreground shadow-xl ring-1 ring-border fixed top-19 bottom-5 left-5 z-30 flex w-70.5 flex-col overflow-hidden rounded-2xl max-lg:right-3 max-lg:left-3 max-lg:w-auto',
    attrs: {
      'data-theme-lab-customizer': 'page',
    },
    children: [
      {
        tag: 'div',
        className: 'space-y-3 border-b border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'flex h-12 items-center justify-between rounded-xl border border-border px-4',
            children: [
              {
                tag: 'h1',
                className: 'text-sm font-semibold',
                children: ['Theme'],
              },
              {
                tag: 'svg',
                className: 'lucide lucide-menu size-5',
                attrs: {
                  xmlns: 'http://www.w3.org/2000/svg',
                  viewBox: '0 0 24 24',
                  width: '1em',
                  height: '1em',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': '2',
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round',
                  display: 'block',
                  'aria-hidden': 'true',
                  style:
                    'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                },
                children: [
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 5h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 12h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 19h16',
                    },
                    children: [],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-3 gap-1 rounded-lg bg-muted p-1',
            children: [
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors bg-foreground text-background',
                attrs: {
                  type: 'button',
                },
                children: ['Tokens'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Themes'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Color'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Shape'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Type'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Motion'],
              },
            ],
          },
        ],
      },
      {
        tag: 'div',
        className:
          'relative size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:size-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-track]:bg-transparent overflow-auto min-h-0 flex-1',
        attrs: {
          'data-slot': 'scroll-area',
          'data-orientation': 'both',
          tabindex: '0',
        },
        children: [
          {
            tag: 'div',
            className: 'space-y-5 p-4',
            children: [
              {
                tag: 'div',
                className: 'flex items-center justify-between gap-2',
                children: [
                  {
                    tag: 'div',
                    className: 'flex gap-1 rounded-lg bg-muted p-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-3 py-1 text-xs font-semibold transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Light'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-3 py-1 text-xs font-semibold transition-colors text-muted-foreground hover:text-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Dark'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Primary'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'primary',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-primary',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-primary-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(24, 24, 24), rgb(24, 24, 24)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['primary'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.21 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'primary-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-primary-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-primary-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(250, 250, 250), rgb(250, 250, 250)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['primary-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.985 0 0)'],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-success/20 text-success',
                        children: ['17.0'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Secondary'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'secondary',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-secondary',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-secondary-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(229, 229, 229), rgb(229, 229, 229)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['secondary'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.923 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'secondary-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-secondary-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-secondary-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(26, 22, 23), rgb(26, 22, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['secondary-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.205 0.006 0)'],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-success/20 text-success',
                        children: ['14.3'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Accent'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'accent',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-accent',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-accent-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(229, 229, 229), rgb(229, 229, 229)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['accent'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.923 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'accent-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-accent-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-accent-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(26, 22, 23), rgb(26, 22, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['accent-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.205 0.006 0)'],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-success/20 text-success',
                        children: ['14.3'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Base'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'background',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-background',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-background-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(255, 255, 255), rgb(255, 255, 255)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['background'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(1 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(26, 22, 23), rgb(26, 22, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.205 0.006 0)'],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Card'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'card',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-card',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-card-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(255, 255, 255), rgb(255, 255, 255)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['card'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(1 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'card-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-card-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-card-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(26, 22, 23), rgb(26, 22, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['card-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.205 0.006 0)'],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-success/20 text-success',
                        children: ['17.9'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Popover'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'popover',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-popover',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-popover-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(255, 255, 255), rgb(255, 255, 255)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['popover'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(1 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'popover-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-popover-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-popover-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(26, 22, 23), rgb(26, 22, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['popover-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.205 0.006 0)'],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-success/20 text-success',
                        children: ['17.9'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Muted'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'muted',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-muted',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-muted-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(229, 229, 229), rgb(229, 229, 229)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['muted'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.923 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'muted-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-muted-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-muted-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(26, 22, 23), rgb(26, 22, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['muted-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: [
                              'color-mix(in oklch,oklch(0.205 0.006 0) 62%,white)',
                            ],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-success/20 text-success',
                        children: ['14.3'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Destructive'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'destructive',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-destructive',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-destructive-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(231, 0, 11), rgb(231, 0, 11)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['destructive'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.577 0.245 27.325)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'destructive-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-destructive-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-destructive-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(250, 250, 250), rgb(250, 250, 250)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['destructive-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.985 0 0)'],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-success/20 text-success',
                        children: ['4.6'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Border & Input'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'border',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-border',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-border-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(229, 229, 229), rgb(229, 229, 229)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['border'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: [
                              'color-mix(in oklch,oklch(0.923 0 0) 82%,oklch(0.205 0.006 0))',
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'input',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-input',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-input-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(229, 229, 229), rgb(229, 229, 229)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['input'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: [
                              'color-mix(in oklch,oklch(0.923 0 0) 82%,oklch(0.205 0.006 0))',
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'ring',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-ring',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-ring-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(24, 24, 24), rgb(24, 24, 24)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['ring'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.21 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Chart'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'chart-1',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-chart-1',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-chart-1-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(23, 23, 23), rgb(23, 23, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['chart-1'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.205 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'chart-2',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-chart-2',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-chart-2-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(229, 229, 229), rgb(229, 229, 229)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['chart-2'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.922 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'chart-3',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-chart-3',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-chart-3-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(23, 23, 23), rgb(23, 23, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['chart-3'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: [
                              'color-mix(in oklch,oklch(0.205 0 0) 72%,oklch(0.923 0 0))',
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'chart-4',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-chart-4',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-chart-4-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(229, 229, 229), rgb(229, 229, 229)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['chart-4'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: [
                              'color-mix(in oklch,oklch(0.922 0 0) 68%,oklch(0.21 0 0))',
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'chart-5',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-chart-5',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-chart-5-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(23, 23, 23), rgb(23, 23, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['chart-5'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: [
                              'color-mix(in oklch,oklch(0.205 0 0) 52%,white)',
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
                className: 'space-y-1.5',
                children: [
                  {
                    tag: 'div',
                    className:
                      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    children: ['Sidebar'],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'sidebar',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-sidebar',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-sidebar-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(229, 229, 229), rgb(229, 229, 229)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['sidebar'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.923 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'sidebar-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-sidebar-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-sidebar-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(26, 22, 23), rgb(26, 22, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['sidebar-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.205 0.006 0)'],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-success/20 text-success',
                        children: ['14.3'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'sidebar-primary',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-sidebar-primary',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-sidebar-primary-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(24, 24, 24), rgb(24, 24, 24)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['sidebar-primary'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.21 0 0)'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'sidebar-primary-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-sidebar-primary-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-sidebar-primary-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(250, 250, 250), rgb(250, 250, 250)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['sidebar-primary-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.985 0 0)'],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-success/20 text-success',
                        children: ['17.0'],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'sidebar-accent',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-sidebar-accent',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-sidebar-accent-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(26, 22, 23), rgb(26, 22, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['sidebar-accent'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: [
                              'color-mix(in oklch,oklch(0.205 0.006 0) 6%,oklch(0.923 0 0))',
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    tag: 'div',
                    className:
                      'flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors border-border bg-muted/40',
                    attrs: {
                      'data-token': 'sidebar-accent-foreground',
                    },
                    children: [
                      {
                        tag: 'div',
                        attrs: {
                          id: 'create-token-sidebar-accent-foreground',
                        },
                        children: [
                          {
                            tag: 'div',
                            attrs: {
                              'data-slot': 'popover',
                            },
                            children: [
                              {
                                tag: 'button',
                                className:
                                  'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
                                attrs: {
                                  'aria-expanded': 'false',
                                  'data-slot': 'popover-trigger',
                                  'aria-haspopup': 'dialog',
                                  id: 'create-token-sidebar-accent-foreground-picker-popover-button',
                                  type: 'button',
                                },
                                children: [
                                  {
                                    tag: 'span',
                                    className:
                                      'pointer-events-none inline-block shrink-0 rounded-[4px] border border-black/10 shadow-sm size-full',
                                    attrs: {
                                      'data-slot': 'color-picker-swatch',
                                      style:
                                        'background: linear-gradient(rgb(26, 22, 23), rgb(26, 22, 23)), repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, transparent 0%, transparent 50%) 0px 0px / 8px 8px, repeating-conic-gradient(rgb(226, 232, 240) 0%, rgb(226, 232, 240) 25%, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%) 0px 0px / 16px 16px;',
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
                        tag: 'span',
                        className: 'min-w-0 flex-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'block text-xs font-medium leading-tight',
                            children: ['sidebar-accent-foreground'],
                          },
                          {
                            tag: 'span',
                            className:
                              'block truncate font-mono text-xs leading-tight text-muted-foreground',
                            children: ['oklch(0.205 0.006 0)'],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className:
                          'shrink-0 rounded px-1 py-0.5 text-xs font-semibold bg-destructive/20 text-destructive',
                        children: ['1.0'],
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
        className: 'space-y-2 border-t border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'truncate rounded-lg border border-border px-3 py-2 font-mono text-xs text-muted-foreground',
            attrs: {
              'data-crease-style': 'nova',
              'data-icon-library': 'lucide',
            },
            children: ['--preset c4zqDt03xwdrsOpnkMhURm4'],
          },
          {
            tag: 'details',
            className: 'group',
            children: [
              {
                tag: 'summary',
                className:
                  'flex h-9 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-sm font-medium hover:bg-muted [&::-webkit-details-marker]:hidden',
                children: ['Open Preset'],
              },
              {
                tag: 'div',
                className: 'mt-2 space-y-2',
                children: [
                  {
                    tag: 'input',
                    className:
                      'h-9 w-full rounded-lg border border-border bg-background px-3 font-mono text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-label': 'Open preset',
                      id: 'create-preset-input',
                      placeholder: 'Paste code or CreaseUI URL',
                      value: 'c4zqDt03xwdrsOpnkMhURm4',
                    },
                  },
                  {
                    tag: 'button',
                    className:
                      "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                        attrs: {
                          'data-slot': 'button-content',
                          style: 'display: contents;',
                        },
                        children: ['Apply Preset'],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-2 gap-2',
            children: [
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Shuffle'],
                  },
                ],
              },
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Reset'],
                  },
                ],
              },
            ],
          },
          {
            tag: 'button',
            className:
              "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 relative w-full bg-primary text-primary-foreground hover:bg-primary/90",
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
                attrs: {
                  'data-slot': 'button-content',
                  style: 'display: contents;',
                },
                children: [
                  {
                    tag: 'svg',
                    className:
                      'lucide lucide-copy size-4 transition-[scale,opacity,filter]',
                    attrs: {
                      xmlns: 'http://www.w3.org/2000/svg',
                      viewBox: '0 0 24 24',
                      width: '1em',
                      height: '1em',
                      fill: 'none',
                      stroke: 'currentColor',
                      'stroke-width': '2',
                      'stroke-linecap': 'round',
                      'stroke-linejoin': 'round',
                      display: 'block',
                      'aria-hidden': 'true',
                      style:
                        'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                    },
                    children: [
                      {
                        tag: 'rect',
                        attrs: {
                          height: '14',
                          rx: '2',
                          ry: '2',
                          width: '14',
                          x: '8',
                          y: '8',
                        },
                        children: [],
                      },
                      {
                        tag: 'path',
                        attrs: {
                          d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
                        },
                        children: [],
                      },
                    ],
                  },
                  'Copy Registry JSON',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  themes: {
    tag: 'aside',
    className:
      'bg-card text-card-foreground shadow-xl ring-1 ring-border fixed top-19 bottom-5 left-5 z-30 flex w-70.5 flex-col overflow-hidden rounded-2xl max-lg:right-3 max-lg:left-3 max-lg:w-auto',
    attrs: {
      'data-theme-lab-customizer': 'page',
    },
    children: [
      {
        tag: 'div',
        className: 'space-y-3 border-b border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'flex h-12 items-center justify-between rounded-xl border border-border px-4',
            children: [
              {
                tag: 'h1',
                className: 'text-sm font-semibold',
                children: ['Theme'],
              },
              {
                tag: 'svg',
                className: 'lucide lucide-menu size-5',
                attrs: {
                  xmlns: 'http://www.w3.org/2000/svg',
                  viewBox: '0 0 24 24',
                  width: '1em',
                  height: '1em',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': '2',
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round',
                  display: 'block',
                  'aria-hidden': 'true',
                  style:
                    'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                },
                children: [
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 5h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 12h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 19h16',
                    },
                    children: [],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-3 gap-1 rounded-lg bg-muted p-1',
            children: [
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Tokens'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors bg-foreground text-background',
                attrs: {
                  type: 'button',
                },
                children: ['Themes'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Color'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Shape'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Type'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Motion'],
              },
            ],
          },
        ],
      },
      {
        tag: 'div',
        className:
          'relative size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:size-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-track]:bg-transparent overflow-auto min-h-0 flex-1',
        attrs: {
          'data-slot': 'scroll-area',
          'data-orientation': 'both',
          tabindex: '0',
        },
        children: [
          {
            tag: 'div',
            className: 'space-y-5 p-4',
            children: [
              {
                tag: 'div',
                className: 'gap-2 grid grid-cols-2',
                children: [
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-foreground/40 bg-accent',
                    attrs: {
                      type: 'button',
                      title: 'The default: neutral greys, no accent, Inter',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(1 0 0);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.21 0 0);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Nova'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title:
                        'Zinc neutrals, a near-black primary and tight headings, after shadcn/ui',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(1 0.004 286);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.21 0 0);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Shadcn'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title:
                        'Tonal surfaces, pill buttons, regular-weight headings, after Material 3',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(1 0.02 293);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.44 0.13 293);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Material'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title:
                        'Silver grey, navy, beveled controls, dark frames and square corners',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.8 0 0);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.3 0.19 264);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Windows 95'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title:
                        'Black lines, hard shadows, heavy tight headings and a loud yellow',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.98 0 0);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.88 0.19 100);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Brutalist'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title:
                        'Base3 cream, blue, and type set in serif, after Ethan Schoonover’s palette',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.965 0.03 56);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.6 0.14 245);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Solarized'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title: 'Frost blue on the polar night, after Nord',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.955 0.018 232);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.62 0.07 213);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Nord'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title: 'A deep blue on blue-tinted surfaces',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(1 0.014 232);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.5 0.14 232);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Ocean'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title: 'Leaf green, a little squarer',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(1 0 0);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.48 0.12 152);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Forest'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title: 'Warm orange, tighter',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(1 0 0);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.6 0.17 38);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Ember'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title: 'Pink, round and serif',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(1 0.02 0);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.56 0.16 328);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Orchid'],
                      },
                    ],
                  },
                  {
                    tag: 'button',
                    className:
                      'flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors border-border bg-muted/40 hover:bg-muted',
                    attrs: {
                      type: 'button',
                      title:
                        'Phosphor green in mono on black: sharp, still, and barely any heading scale',
                    },
                    children: [
                      {
                        tag: 'span',
                        className: 'flex h-8 items-end gap-1',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(1 0.012 145);',
                            },
                            children: [],
                          },
                          {
                            tag: 'span',
                            className:
                              'size-3.5 rounded-full ring-1 ring-border',
                            attrs: {
                              style: 'background: oklch(0.55 0.2 145);',
                            },
                            children: [],
                          },
                        ],
                      },
                      {
                        tag: 'span',
                        className: 'truncate text-xs font-medium',
                        children: ['Terminal'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Style',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Style'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Nova'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Vega'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Maia'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Lyra'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Mira'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Luma'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Sera'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Rhea'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Icons',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Icons'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Lucide'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Hugeicons'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Tabler'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Phosphor'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Remixicon'],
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
        className: 'space-y-2 border-t border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'truncate rounded-lg border border-border px-3 py-2 font-mono text-xs text-muted-foreground',
            attrs: {
              'data-crease-style': 'nova',
              'data-icon-library': 'lucide',
            },
            children: ['--preset c4zqDt03xwdrsOpnkMhURm4'],
          },
          {
            tag: 'details',
            className: 'group',
            children: [
              {
                tag: 'summary',
                className:
                  'flex h-9 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-sm font-medium hover:bg-muted [&::-webkit-details-marker]:hidden',
                children: ['Open Preset'],
              },
              {
                tag: 'div',
                className: 'mt-2 space-y-2',
                children: [
                  {
                    tag: 'input',
                    className:
                      'h-9 w-full rounded-lg border border-border bg-background px-3 font-mono text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-label': 'Open preset',
                      id: 'create-preset-input',
                      placeholder: 'Paste code or CreaseUI URL',
                      value: 'c4zqDt03xwdrsOpnkMhURm4',
                    },
                  },
                  {
                    tag: 'button',
                    className:
                      "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                        attrs: {
                          'data-slot': 'button-content',
                          style: 'display: contents;',
                        },
                        children: ['Apply Preset'],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-2 gap-2',
            children: [
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Shuffle'],
                  },
                ],
              },
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Reset'],
                  },
                ],
              },
            ],
          },
          {
            tag: 'button',
            className:
              "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 relative w-full bg-primary text-primary-foreground hover:bg-primary/90",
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
                attrs: {
                  'data-slot': 'button-content',
                  style: 'display: contents;',
                },
                children: [
                  {
                    tag: 'svg',
                    className:
                      'lucide lucide-copy size-4 transition-[scale,opacity,filter]',
                    attrs: {
                      xmlns: 'http://www.w3.org/2000/svg',
                      viewBox: '0 0 24 24',
                      width: '1em',
                      height: '1em',
                      fill: 'none',
                      stroke: 'currentColor',
                      'stroke-width': '2',
                      'stroke-linecap': 'round',
                      'stroke-linejoin': 'round',
                      display: 'block',
                      'aria-hidden': 'true',
                      style:
                        'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                    },
                    children: [
                      {
                        tag: 'rect',
                        attrs: {
                          height: '14',
                          rx: '2',
                          ry: '2',
                          width: '14',
                          x: '8',
                          y: '8',
                        },
                        children: [],
                      },
                      {
                        tag: 'path',
                        attrs: {
                          d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
                        },
                        children: [],
                      },
                    ],
                  },
                  'Copy Registry JSON',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  color: {
    tag: 'aside',
    className:
      'bg-card text-card-foreground shadow-xl ring-1 ring-border fixed top-19 bottom-5 left-5 z-30 flex w-70.5 flex-col overflow-hidden rounded-2xl max-lg:right-3 max-lg:left-3 max-lg:w-auto',
    attrs: {
      'data-theme-lab-customizer': 'page',
    },
    children: [
      {
        tag: 'div',
        className: 'space-y-3 border-b border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'flex h-12 items-center justify-between rounded-xl border border-border px-4',
            children: [
              {
                tag: 'h1',
                className: 'text-sm font-semibold',
                children: ['Theme'],
              },
              {
                tag: 'svg',
                className: 'lucide lucide-menu size-5',
                attrs: {
                  xmlns: 'http://www.w3.org/2000/svg',
                  viewBox: '0 0 24 24',
                  width: '1em',
                  height: '1em',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': '2',
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round',
                  display: 'block',
                  'aria-hidden': 'true',
                  style:
                    'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                },
                children: [
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 5h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 12h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 19h16',
                    },
                    children: [],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-3 gap-1 rounded-lg bg-muted p-1',
            children: [
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Tokens'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Themes'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors bg-foreground text-background',
                attrs: {
                  type: 'button',
                },
                children: ['Color'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Shape'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Type'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Motion'],
              },
            ],
          },
        ],
      },
      {
        tag: 'div',
        className:
          'relative size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:size-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-track]:bg-transparent overflow-auto min-h-0 flex-1',
        attrs: {
          'data-slot': 'scroll-area',
          'data-orientation': 'both',
          tabindex: '0',
        },
        children: [
          {
            tag: 'div',
            className: 'space-y-5 p-4',
            children: [
              {
                tag: 'div',
                attrs: {
                  'data-slot': 'popover',
                },
                children: [
                  {
                    tag: 'button',
                    className:
                      'size-8 shrink-0 p-0 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 relative flex h-16.5 w-full items-end justify-between rounded-lg border border-border bg-muted/40 px-3 pb-2.5 text-left shadow-none outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-expanded': 'false',
                      'data-slot': 'popover-trigger',
                      'aria-haspopup': 'dialog',
                      id: 'create-accent-picker-popover-button',
                      type: 'button',
                    },
                    children: [
                      {
                        tag: 'div',
                        className:
                          'flex min-w-0 flex-1 items-end justify-between',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'absolute top-2.5 left-3 text-xs font-medium text-muted-foreground',
                            children: ['Accent'],
                          },
                          {
                            tag: 'span',
                            className:
                              'truncate font-mono text-[15px] font-semibold',
                            children: ['#181818'],
                          },
                          {
                            tag: 'span',
                            className:
                              'ml-3 mb-0.5 size-5 rounded-md ring-1 ring-inset ring-border',
                            attrs: {
                              'aria-hidden': 'true',
                              style: 'background: oklch(0.21 0 0);',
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
                attrs: {
                  'data-slot': 'popover',
                },
                children: [
                  {
                    tag: 'button',
                    className:
                      'size-8 shrink-0 p-0 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 relative flex h-16.5 w-full items-end justify-between rounded-lg border border-border bg-muted/40 px-3 pb-2.5 text-left shadow-none outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-expanded': 'false',
                      'data-slot': 'popover-trigger',
                      'aria-haspopup': 'dialog',
                      id: 'create-surface-light-picker-popover-button',
                      type: 'button',
                    },
                    children: [
                      {
                        tag: 'div',
                        className:
                          'flex min-w-0 flex-1 items-end justify-between',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'absolute top-2.5 left-3 text-xs font-medium text-muted-foreground',
                            children: ['Surface — light'],
                          },
                          {
                            tag: 'span',
                            className:
                              'truncate font-mono text-[15px] font-semibold',
                            children: ['#ffffff'],
                          },
                          {
                            tag: 'span',
                            className:
                              'ml-3 mb-0.5 size-5 rounded-md ring-1 ring-inset ring-border',
                            attrs: {
                              'aria-hidden': 'true',
                              style: 'background: oklch(1 0 0);',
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
                attrs: {
                  'data-slot': 'popover',
                },
                children: [
                  {
                    tag: 'button',
                    className:
                      'size-8 shrink-0 p-0 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 relative flex h-16.5 w-full items-end justify-between rounded-lg border border-border bg-muted/40 px-3 pb-2.5 text-left shadow-none outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-expanded': 'false',
                      'data-slot': 'popover-trigger',
                      'aria-haspopup': 'dialog',
                      id: 'create-surface-dark-picker-popover-button',
                      type: 'button',
                    },
                    children: [
                      {
                        tag: 'div',
                        className:
                          'flex min-w-0 flex-1 items-end justify-between',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'absolute top-2.5 left-3 text-xs font-medium text-muted-foreground',
                            children: ['Surface — dark'],
                          },
                          {
                            tag: 'span',
                            className:
                              'truncate font-mono text-[15px] font-semibold',
                            children: ['#171717'],
                          },
                          {
                            tag: 'span',
                            className:
                              'ml-3 mb-0.5 size-5 rounded-md ring-1 ring-inset ring-border',
                            attrs: {
                              'aria-hidden': 'true',
                              style: 'background: oklch(0.205 0 0);',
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
                attrs: {
                  'data-slot': 'popover',
                },
                children: [
                  {
                    tag: 'button',
                    className:
                      'relative flex h-16.5 w-full items-end justify-between rounded-lg border border-border bg-muted/40 px-3 pb-2.5 text-left shadow-none outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-expanded': 'false',
                      'data-slot': 'popover-trigger',
                      'aria-haspopup': 'dialog',
                      id: 'create-base-picker-button',
                      type: 'button',
                    },
                    children: [
                      {
                        tag: 'div',
                        className:
                          'flex min-w-0 flex-1 items-end justify-between',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'absolute top-2.5 left-3 text-xs font-medium text-muted-foreground',
                            children: ['Base'],
                          },
                          {
                            tag: 'span',
                            className: 'truncate text-[15px] font-semibold',
                            children: ['Neutral'],
                          },
                          {
                            tag: 'span',
                            className: 'ml-3 flex items-center gap-3 pb-0.5',
                            children: [
                              {
                                tag: 'span',
                                className: 'size-3.5 rounded-full bg-zinc-400',
                                attrs: {
                                  'aria-hidden': 'true',
                                },
                                children: [],
                              },
                              {
                                tag: 'svg',
                                className:
                                  'lucide lucide-chevron-right size-4 text-muted-foreground',
                                attrs: {
                                  xmlns: 'http://www.w3.org/2000/svg',
                                  viewBox: '0 0 24 24',
                                  width: '1em',
                                  height: '1em',
                                  fill: 'none',
                                  stroke: 'currentColor',
                                  'stroke-width': '2',
                                  'stroke-linecap': 'round',
                                  'stroke-linejoin': 'round',
                                  display: 'block',
                                  'aria-hidden': 'true',
                                  style:
                                    'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                                },
                                children: [
                                  {
                                    tag: 'path',
                                    attrs: {
                                      d: 'm9 18 6-6-6-6',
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
                tag: 'div',
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Hover',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Hover'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Surface'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Neutral'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Accent'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                attrs: {
                  'data-slot': 'popover',
                },
                children: [
                  {
                    tag: 'button',
                    className:
                      'size-8 shrink-0 p-0 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 relative flex h-16.5 w-full items-end justify-between rounded-lg border border-border bg-muted/40 px-3 pb-2.5 text-left shadow-none outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-expanded': 'false',
                      'data-slot': 'popover-trigger',
                      'aria-haspopup': 'dialog',
                      id: 'create-chart-picker-popover-button',
                      type: 'button',
                    },
                    children: [
                      {
                        tag: 'div',
                        className:
                          'flex min-w-0 flex-1 items-end justify-between',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'absolute top-2.5 left-3 text-xs font-medium text-muted-foreground',
                            children: ['Chart'],
                          },
                          {
                            tag: 'span',
                            className:
                              'truncate font-mono text-[15px] font-semibold',
                            children: ['#171717'],
                          },
                          {
                            tag: 'span',
                            className:
                              'ml-3 mb-0.5 size-5 rounded-md ring-1 ring-inset ring-border',
                            attrs: {
                              'aria-hidden': 'true',
                              style: 'background: oklch(0.205 0 0);',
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
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Menu accent',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Menu accent'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Subtle'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Bold'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Menu color',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Menu color'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Default'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Inverted'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Default Translucent'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Inverted Translucent'],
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
        className: 'space-y-2 border-t border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'truncate rounded-lg border border-border px-3 py-2 font-mono text-xs text-muted-foreground',
            attrs: {
              'data-crease-style': 'nova',
              'data-icon-library': 'lucide',
            },
            children: ['--preset c4zqDt03xwdrsOpnkMhURm4'],
          },
          {
            tag: 'details',
            className: 'group',
            children: [
              {
                tag: 'summary',
                className:
                  'flex h-9 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-sm font-medium hover:bg-muted [&::-webkit-details-marker]:hidden',
                children: ['Open Preset'],
              },
              {
                tag: 'div',
                className: 'mt-2 space-y-2',
                children: [
                  {
                    tag: 'input',
                    className:
                      'h-9 w-full rounded-lg border border-border bg-background px-3 font-mono text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-label': 'Open preset',
                      id: 'create-preset-input',
                      placeholder: 'Paste code or CreaseUI URL',
                      value: 'c4zqDt03xwdrsOpnkMhURm4',
                    },
                  },
                  {
                    tag: 'button',
                    className:
                      "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                        attrs: {
                          'data-slot': 'button-content',
                          style: 'display: contents;',
                        },
                        children: ['Apply Preset'],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-2 gap-2',
            children: [
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Shuffle'],
                  },
                ],
              },
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Reset'],
                  },
                ],
              },
            ],
          },
          {
            tag: 'button',
            className:
              "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 relative w-full bg-primary text-primary-foreground hover:bg-primary/90",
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
                attrs: {
                  'data-slot': 'button-content',
                  style: 'display: contents;',
                },
                children: [
                  {
                    tag: 'svg',
                    className:
                      'lucide lucide-copy size-4 transition-[scale,opacity,filter]',
                    attrs: {
                      xmlns: 'http://www.w3.org/2000/svg',
                      viewBox: '0 0 24 24',
                      width: '1em',
                      height: '1em',
                      fill: 'none',
                      stroke: 'currentColor',
                      'stroke-width': '2',
                      'stroke-linecap': 'round',
                      'stroke-linejoin': 'round',
                      display: 'block',
                      'aria-hidden': 'true',
                      style:
                        'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                    },
                    children: [
                      {
                        tag: 'rect',
                        attrs: {
                          height: '14',
                          rx: '2',
                          ry: '2',
                          width: '14',
                          x: '8',
                          y: '8',
                        },
                        children: [],
                      },
                      {
                        tag: 'path',
                        attrs: {
                          d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
                        },
                        children: [],
                      },
                    ],
                  },
                  'Copy Registry JSON',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  shape: {
    tag: 'aside',
    className:
      'bg-card text-card-foreground shadow-xl ring-1 ring-border fixed top-19 bottom-5 left-5 z-30 flex w-70.5 flex-col overflow-hidden rounded-2xl max-lg:right-3 max-lg:left-3 max-lg:w-auto',
    attrs: {
      'data-theme-lab-customizer': 'page',
    },
    children: [
      {
        tag: 'div',
        className: 'space-y-3 border-b border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'flex h-12 items-center justify-between rounded-xl border border-border px-4',
            children: [
              {
                tag: 'h1',
                className: 'text-sm font-semibold',
                children: ['Theme'],
              },
              {
                tag: 'svg',
                className: 'lucide lucide-menu size-5',
                attrs: {
                  xmlns: 'http://www.w3.org/2000/svg',
                  viewBox: '0 0 24 24',
                  width: '1em',
                  height: '1em',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': '2',
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round',
                  display: 'block',
                  'aria-hidden': 'true',
                  style:
                    'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                },
                children: [
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 5h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 12h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 19h16',
                    },
                    children: [],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-3 gap-1 rounded-lg bg-muted p-1',
            children: [
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Tokens'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Themes'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Color'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors bg-foreground text-background',
                attrs: {
                  type: 'button',
                },
                children: ['Shape'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Type'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Motion'],
              },
            ],
          },
        ],
      },
      {
        tag: 'div',
        className:
          'relative size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:size-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-track]:bg-transparent overflow-auto min-h-0 flex-1',
        attrs: {
          'data-slot': 'scroll-area',
          'data-orientation': 'both',
          tabindex: '0',
        },
        children: [
          {
            tag: 'div',
            className: 'space-y-5 p-4',
            children: [
              {
                tag: 'div',
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Controls',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Controls'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Rounded'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Pill'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Outlines',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Outlines'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Soft'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Strong'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Ink'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Shadow style',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Shadow style'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Soft'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Hard'],
                      },
                    ],
                  },
                ],
              },
              {
                tag: 'div',
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Relief',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Relief'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Flat'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Soft'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Hard'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Bevel'],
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
        className: 'space-y-2 border-t border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'truncate rounded-lg border border-border px-3 py-2 font-mono text-xs text-muted-foreground',
            attrs: {
              'data-crease-style': 'nova',
              'data-icon-library': 'lucide',
            },
            children: ['--preset c4zqDt03xwdrsOpnkMhURm4'],
          },
          {
            tag: 'details',
            className: 'group',
            children: [
              {
                tag: 'summary',
                className:
                  'flex h-9 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-sm font-medium hover:bg-muted [&::-webkit-details-marker]:hidden',
                children: ['Open Preset'],
              },
              {
                tag: 'div',
                className: 'mt-2 space-y-2',
                children: [
                  {
                    tag: 'input',
                    className:
                      'h-9 w-full rounded-lg border border-border bg-background px-3 font-mono text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-label': 'Open preset',
                      id: 'create-preset-input',
                      placeholder: 'Paste code or CreaseUI URL',
                      value: 'c4zqDt03xwdrsOpnkMhURm4',
                    },
                  },
                  {
                    tag: 'button',
                    className:
                      "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                        attrs: {
                          'data-slot': 'button-content',
                          style: 'display: contents;',
                        },
                        children: ['Apply Preset'],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-2 gap-2',
            children: [
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Shuffle'],
                  },
                ],
              },
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Reset'],
                  },
                ],
              },
            ],
          },
          {
            tag: 'button',
            className:
              "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 relative w-full bg-primary text-primary-foreground hover:bg-primary/90",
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
                attrs: {
                  'data-slot': 'button-content',
                  style: 'display: contents;',
                },
                children: [
                  {
                    tag: 'svg',
                    className:
                      'lucide lucide-copy size-4 transition-[scale,opacity,filter]',
                    attrs: {
                      xmlns: 'http://www.w3.org/2000/svg',
                      viewBox: '0 0 24 24',
                      width: '1em',
                      height: '1em',
                      fill: 'none',
                      stroke: 'currentColor',
                      'stroke-width': '2',
                      'stroke-linecap': 'round',
                      'stroke-linejoin': 'round',
                      display: 'block',
                      'aria-hidden': 'true',
                      style:
                        'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                    },
                    children: [
                      {
                        tag: 'rect',
                        attrs: {
                          height: '14',
                          rx: '2',
                          ry: '2',
                          width: '14',
                          x: '8',
                          y: '8',
                        },
                        children: [],
                      },
                      {
                        tag: 'path',
                        attrs: {
                          d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
                        },
                        children: [],
                      },
                    ],
                  },
                  'Copy Registry JSON',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  type: {
    tag: 'aside',
    className:
      'bg-card text-card-foreground shadow-xl ring-1 ring-border fixed top-19 bottom-5 left-5 z-30 flex w-70.5 flex-col overflow-hidden rounded-2xl max-lg:right-3 max-lg:left-3 max-lg:w-auto',
    attrs: {
      'data-theme-lab-customizer': 'page',
    },
    children: [
      {
        tag: 'div',
        className: 'space-y-3 border-b border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'flex h-12 items-center justify-between rounded-xl border border-border px-4',
            children: [
              {
                tag: 'h1',
                className: 'text-sm font-semibold',
                children: ['Theme'],
              },
              {
                tag: 'svg',
                className: 'lucide lucide-menu size-5',
                attrs: {
                  xmlns: 'http://www.w3.org/2000/svg',
                  viewBox: '0 0 24 24',
                  width: '1em',
                  height: '1em',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': '2',
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round',
                  display: 'block',
                  'aria-hidden': 'true',
                  style:
                    'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                },
                children: [
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 5h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 12h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 19h16',
                    },
                    children: [],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-3 gap-1 rounded-lg bg-muted p-1',
            children: [
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Tokens'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Themes'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Color'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Shape'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors bg-foreground text-background',
                attrs: {
                  type: 'button',
                },
                children: ['Type'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Motion'],
              },
            ],
          },
        ],
      },
      {
        tag: 'div',
        className:
          'relative size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:size-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-track]:bg-transparent overflow-auto min-h-0 flex-1',
        attrs: {
          'data-slot': 'scroll-area',
          'data-orientation': 'both',
          tabindex: '0',
        },
        children: [
          {
            tag: 'div',
            className: 'space-y-5 p-4',
            children: [
              {
                tag: 'div',
                attrs: {
                  'data-slot': 'popover',
                },
                children: [
                  {
                    tag: 'button',
                    className:
                      'relative flex h-16.5 w-full items-end justify-between rounded-lg border border-border bg-muted/40 px-3 pb-2.5 text-left shadow-none outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-expanded': 'false',
                      'data-slot': 'popover-trigger',
                      'aria-haspopup': 'dialog',
                      id: 'create-font-picker-button',
                      type: 'button',
                    },
                    children: [
                      {
                        tag: 'div',
                        className:
                          'flex min-w-0 flex-1 items-end justify-between',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'absolute top-2.5 left-3 text-xs font-medium text-muted-foreground',
                            children: ['Font'],
                          },
                          {
                            tag: 'span',
                            className: 'truncate text-[15px] font-semibold',
                            children: ['Inter'],
                          },
                          {
                            tag: 'span',
                            className: 'ml-3 flex items-center gap-3 pb-0.5',
                            children: [
                              {
                                tag: 'svg',
                                className:
                                  'lucide lucide-chevron-right size-4 text-muted-foreground',
                                attrs: {
                                  xmlns: 'http://www.w3.org/2000/svg',
                                  viewBox: '0 0 24 24',
                                  width: '1em',
                                  height: '1em',
                                  fill: 'none',
                                  stroke: 'currentColor',
                                  'stroke-width': '2',
                                  'stroke-linecap': 'round',
                                  'stroke-linejoin': 'round',
                                  display: 'block',
                                  'aria-hidden': 'true',
                                  style:
                                    'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                                },
                                children: [
                                  {
                                    tag: 'path',
                                    attrs: {
                                      d: 'm9 18 6-6-6-6',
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
                tag: 'div',
                attrs: {
                  'data-slot': 'popover',
                },
                children: [
                  {
                    tag: 'button',
                    className:
                      'relative flex h-16.5 w-full items-end justify-between rounded-lg border border-border bg-muted/40 px-3 pb-2.5 text-left shadow-none outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-expanded': 'false',
                      'data-slot': 'popover-trigger',
                      'aria-haspopup': 'dialog',
                      id: 'create-heading-picker-button',
                      type: 'button',
                    },
                    children: [
                      {
                        tag: 'div',
                        className:
                          'flex min-w-0 flex-1 items-end justify-between',
                        children: [
                          {
                            tag: 'span',
                            className:
                              'absolute top-2.5 left-3 text-xs font-medium text-muted-foreground',
                            children: ['Heading font'],
                          },
                          {
                            tag: 'span',
                            className: 'truncate text-[15px] font-semibold',
                            children: ['Inherit'],
                          },
                          {
                            tag: 'span',
                            className: 'ml-3 flex items-center gap-3 pb-0.5',
                            children: [
                              {
                                tag: 'svg',
                                className:
                                  'lucide lucide-chevron-right size-4 text-muted-foreground',
                                attrs: {
                                  xmlns: 'http://www.w3.org/2000/svg',
                                  viewBox: '0 0 24 24',
                                  width: '1em',
                                  height: '1em',
                                  fill: 'none',
                                  stroke: 'currentColor',
                                  'stroke-width': '2',
                                  'stroke-linecap': 'round',
                                  'stroke-linejoin': 'round',
                                  display: 'block',
                                  'aria-hidden': 'true',
                                  style:
                                    'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                                },
                                children: [
                                  {
                                    tag: 'path',
                                    attrs: {
                                      d: 'm9 18 6-6-6-6',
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
            ],
          },
        ],
      },
      {
        tag: 'div',
        className: 'space-y-2 border-t border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'truncate rounded-lg border border-border px-3 py-2 font-mono text-xs text-muted-foreground',
            attrs: {
              'data-crease-style': 'nova',
              'data-icon-library': 'lucide',
            },
            children: ['--preset c4zqDt03xwdrsOpnkMhURm4'],
          },
          {
            tag: 'details',
            className: 'group',
            children: [
              {
                tag: 'summary',
                className:
                  'flex h-9 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-sm font-medium hover:bg-muted [&::-webkit-details-marker]:hidden',
                children: ['Open Preset'],
              },
              {
                tag: 'div',
                className: 'mt-2 space-y-2',
                children: [
                  {
                    tag: 'input',
                    className:
                      'h-9 w-full rounded-lg border border-border bg-background px-3 font-mono text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-label': 'Open preset',
                      id: 'create-preset-input',
                      placeholder: 'Paste code or CreaseUI URL',
                      value: 'c4zqDt03xwdrsOpnkMhURm4',
                    },
                  },
                  {
                    tag: 'button',
                    className:
                      "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                        attrs: {
                          'data-slot': 'button-content',
                          style: 'display: contents;',
                        },
                        children: ['Apply Preset'],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-2 gap-2',
            children: [
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Shuffle'],
                  },
                ],
              },
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Reset'],
                  },
                ],
              },
            ],
          },
          {
            tag: 'button',
            className:
              "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 relative w-full bg-primary text-primary-foreground hover:bg-primary/90",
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
                attrs: {
                  'data-slot': 'button-content',
                  style: 'display: contents;',
                },
                children: [
                  {
                    tag: 'svg',
                    className:
                      'lucide lucide-copy size-4 transition-[scale,opacity,filter]',
                    attrs: {
                      xmlns: 'http://www.w3.org/2000/svg',
                      viewBox: '0 0 24 24',
                      width: '1em',
                      height: '1em',
                      fill: 'none',
                      stroke: 'currentColor',
                      'stroke-width': '2',
                      'stroke-linecap': 'round',
                      'stroke-linejoin': 'round',
                      display: 'block',
                      'aria-hidden': 'true',
                      style:
                        'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                    },
                    children: [
                      {
                        tag: 'rect',
                        attrs: {
                          height: '14',
                          rx: '2',
                          ry: '2',
                          width: '14',
                          x: '8',
                          y: '8',
                        },
                        children: [],
                      },
                      {
                        tag: 'path',
                        attrs: {
                          d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
                        },
                        children: [],
                      },
                    ],
                  },
                  'Copy Registry JSON',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  motion: {
    tag: 'aside',
    className:
      'bg-card text-card-foreground shadow-xl ring-1 ring-border fixed top-19 bottom-5 left-5 z-30 flex w-70.5 flex-col overflow-hidden rounded-2xl max-lg:right-3 max-lg:left-3 max-lg:w-auto',
    attrs: {
      'data-theme-lab-customizer': 'page',
    },
    children: [
      {
        tag: 'div',
        className: 'space-y-3 border-b border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'flex h-12 items-center justify-between rounded-xl border border-border px-4',
            children: [
              {
                tag: 'h1',
                className: 'text-sm font-semibold',
                children: ['Theme'],
              },
              {
                tag: 'svg',
                className: 'lucide lucide-menu size-5',
                attrs: {
                  xmlns: 'http://www.w3.org/2000/svg',
                  viewBox: '0 0 24 24',
                  width: '1em',
                  height: '1em',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': '2',
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round',
                  display: 'block',
                  'aria-hidden': 'true',
                  style:
                    'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                },
                children: [
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 5h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 12h16',
                    },
                    children: [],
                  },
                  {
                    tag: 'path',
                    attrs: {
                      d: 'M4 19h16',
                    },
                    children: [],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-3 gap-1 rounded-lg bg-muted p-1',
            children: [
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Tokens'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Themes'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Color'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Shape'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors text-muted-foreground hover:text-foreground',
                attrs: {
                  type: 'button',
                },
                children: ['Type'],
              },
              {
                tag: 'button',
                className:
                  'rounded-md px-1 py-1.5 text-[11px] font-semibold transition-colors bg-foreground text-background',
                attrs: {
                  type: 'button',
                },
                children: ['Motion'],
              },
            ],
          },
        ],
      },
      {
        tag: 'div',
        className:
          'relative size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:size-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-track]:bg-transparent overflow-auto min-h-0 flex-1',
        attrs: {
          'data-slot': 'scroll-area',
          'data-orientation': 'both',
          tabindex: '0',
        },
        children: [
          {
            tag: 'div',
            className: 'space-y-5 p-4',
            children: [
              {
                tag: 'div',
                className: 'space-y-1.5',
                attrs: {
                  'data-seg': 'Easing',
                },
                children: [
                  {
                    tag: 'div',
                    className: 'text-xs font-medium text-muted-foreground',
                    children: ['Easing'],
                  },
                  {
                    tag: 'div',
                    className: 'flex flex-wrap gap-1',
                    children: [
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-foreground text-background',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Ease'],
                      },
                      {
                        tag: 'button',
                        className:
                          'rounded-md px-2 py-1 text-xs font-medium transition-colors bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                        attrs: {
                          type: 'button',
                        },
                        children: ['Spring'],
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
        className: 'space-y-2 border-t border-border p-4',
        children: [
          {
            tag: 'div',
            className:
              'truncate rounded-lg border border-border px-3 py-2 font-mono text-xs text-muted-foreground',
            attrs: {
              'data-crease-style': 'nova',
              'data-icon-library': 'lucide',
            },
            children: ['--preset c4zqDt03xwdrsOpnkMhURm4'],
          },
          {
            tag: 'details',
            className: 'group',
            children: [
              {
                tag: 'summary',
                className:
                  'flex h-9 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-sm font-medium hover:bg-muted [&::-webkit-details-marker]:hidden',
                children: ['Open Preset'],
              },
              {
                tag: 'div',
                className: 'mt-2 space-y-2',
                children: [
                  {
                    tag: 'input',
                    className:
                      'h-9 w-full rounded-lg border border-border bg-background px-3 font-mono text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    attrs: {
                      'aria-label': 'Open preset',
                      id: 'create-preset-input',
                      placeholder: 'Paste code or CreaseUI URL',
                      value: 'c4zqDt03xwdrsOpnkMhURm4',
                    },
                  },
                  {
                    tag: 'button',
                    className:
                      "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                        attrs: {
                          'data-slot': 'button-content',
                          style: 'display: contents;',
                        },
                        children: ['Apply Preset'],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            tag: 'div',
            className: 'grid grid-cols-2 gap-2',
            children: [
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Shuffle'],
                  },
                ],
              },
              {
                tag: 'button',
                className:
                  "group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-xs aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 w-full border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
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
                    attrs: {
                      'data-slot': 'button-content',
                      style: 'display: contents;',
                    },
                    children: ['Reset'],
                  },
                ],
              },
            ],
          },
          {
            tag: 'button',
            className:
              "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 relative w-full bg-primary text-primary-foreground hover:bg-primary/90",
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
                attrs: {
                  'data-slot': 'button-content',
                  style: 'display: contents;',
                },
                children: [
                  {
                    tag: 'svg',
                    className:
                      'lucide lucide-copy size-4 transition-[scale,opacity,filter]',
                    attrs: {
                      xmlns: 'http://www.w3.org/2000/svg',
                      viewBox: '0 0 24 24',
                      width: '1em',
                      height: '1em',
                      fill: 'none',
                      stroke: 'currentColor',
                      'stroke-width': '2',
                      'stroke-linecap': 'round',
                      'stroke-linejoin': 'round',
                      display: 'block',
                      'aria-hidden': 'true',
                      style:
                        'box-sizing: border-box; vertical-align: middle; flex-shrink: 0;',
                    },
                    children: [
                      {
                        tag: 'rect',
                        attrs: {
                          height: '14',
                          rx: '2',
                          ry: '2',
                          width: '14',
                          x: '8',
                          y: '8',
                        },
                        children: [],
                      },
                      {
                        tag: 'path',
                        attrs: {
                          d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
                        },
                        children: [],
                      },
                    ],
                  },
                  'Copy Registry JSON',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
}
