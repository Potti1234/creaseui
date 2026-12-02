import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { TabsBehavior, type TabsProps, type TabsTab } from '../behaviors/tabs'
import { cn } from '../lib/cn'

type TabsOptions<Msg> = Parameters<typeof TabsBehavior<Msg>>[1]

const tailwind = {
  root: 'group/tabs flex min-w-0 gap-2 data-[orientation=horizontal]:flex-col',
  list: 'group/tabs-list inline-flex w-fit max-w-full shrink-0 items-center justify-center-safe self-start overflow-x-auto rounded-lg bg-muted p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:data-[variant=default]:h-9 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:gap-1 data-[variant=line]:rounded-none data-[variant=line]:bg-transparent',
  tab: 'relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all outline-none group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring data-disabled:pointer-events-none data-disabled:opacity-50 data-active:bg-background data-active:text-foreground data-active:shadow-xs data-[variant=line]:h-auto data-[variant=line]:bg-transparent data-[variant=line]:shadow-none data-[variant=line]:after:absolute data-[variant=line]:after:inset-x-0 data-[variant=line]:after:bottom-[-3px] data-[variant=line]:after:h-0.5 data-[variant=line]:after:bg-foreground data-[variant=line]:after:opacity-0 data-[variant=line]:data-active:after:opacity-100',
  labelHidden: 'sr-only',
  panel:
    'min-w-0 flex-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
}

export type TabContent<Msg, R = never> = TabsTab & {
  readonly label: View.Input<Msg, R>
  readonly icon?: View.Input<Msg, R>
  readonly isLabelHidden?: boolean
  readonly content: View.Input<Msg, R>
}

export const Tabs = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    props,
    tabs,
    ariaLabel = 'Tabs',
    variant = 'default',
    direction,
    className,
    ...options
  }: Omit<TabsOptions<Msg>, 'props' | 'view' | 'fallback'> & {
    readonly props: Omit<TabsProps, 'tabs'>
    readonly tabs: ReadonlyArray<TabContent<NoInfer<Msg>, R>>
    readonly ariaLabel?: string
    readonly variant?: 'default' | 'line'
    readonly direction?: 'ltr' | 'rtl'
    readonly className?: string
  },
  styles: typeof tailwind = tailwind,
) =>
  TabsBehavior(h, {
    ...options,
    props: {
      activateOnFocus: true,
      ...props,
      tabs: tabs.map(({ value, disabled, keepMounted }) => ({
        value,
        disabled,
        keepMounted,
      })),
    },
    view: parts =>
      parts
        .root(
          h.div
            .class(cn(styles.root, className))
            .attrs({ 'data-slot': 'tabs', dir: direction }),
        )
        .children(
          parts
            .list(
              h.div.class(styles.list).attrs({
                'aria-label': ariaLabel,
                'data-slot': 'tabs-list',
                'data-variant': variant,
              }),
            )
            .children(
              ...tabs.map(tab =>
                parts
                  .tab({
                    value: tab.value,
                    element: h.button.class(styles.tab).attrs({
                      'data-slot': 'tabs-trigger',
                      'data-variant': variant,
                    }),
                  })
                  .children(
                    tab.icon === undefined
                      ? undefined
                      : h.span.attr('aria-hidden', 'true').children(tab.icon),
                    tab.isLabelHidden
                      ? h.span.class(styles.labelHidden).children(tab.label)
                      : tab.label,
                  ),
              ),
            ),
          h.div
            .attr('data-slot', 'tabs-panels')
            .style({
              display: parts.value === null ? 'contents' : 'grid',
              position: 'relative',
              gridTemplateColumns: 'minmax(0, 1fr)',
              flexGrow: '1',
              minWidth: '0',
            })
            .children(
              ...tabs.map(tab => {
                const outgoing =
                  parts.value !== null && parts.value !== tab.value
                return parts
                  .panel({
                    value: tab.value,
                    element: h.div
                      .class(styles.panel)
                      .attr('data-slot', 'tabs-content')
                      .style({
                        gridArea: '1 / 1',
                        position: outgoing ? 'absolute' : undefined,
                        inset: outgoing ? '0' : undefined,
                      }),
                  })
                  ?.children(tab.content)
              }),
            ),
        ),
  })
