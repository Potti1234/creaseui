import { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { BannerBehavior } from '../behaviors/banner'
import {
  ChevronDown,
  ChevronUp,
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  X,
} from '../behaviors/icon-nodes'
import { IconSvgBehavior, type IconNode } from '../behaviors/icon-svg'
import { cn } from '../lib/cn'

type Options<Msg> = Parameters<typeof BannerBehavior<Msg>>[1]
type Status = 'info' | 'warning' | 'error' | 'success'
const statusIcons = {
  info: Info,
  warning: TriangleAlert,
  error: CircleAlert,
  success: CircleCheck,
} satisfies Record<Status, IconNode>

export type BannerProps<Msg, R = never> = Omit<
  Options<Msg>,
  'view' | 'fallback'
> & {
  readonly id: string
  readonly title: View.Input<Msg, R>
  readonly description?: View.Input<Msg, R>
  readonly status: Status
  readonly icon?: View.Input<Msg, R>
  readonly dismissible?: boolean
  /** Accessible name of the dismiss button; `Dismiss banner` by default. */
  readonly dismissLabel?: string
  /** Accessible name of the toggle while the content is hidden; `Show more` by default. */
  readonly moreLabel?: string
  /** Accessible name of the toggle while the content shows; `Show less` by default. */
  readonly lessLabel?: string
  readonly collapsible?: boolean
  readonly endContent?: View.Input<Msg, R>
  readonly children?: View.Input<Msg, R>
  readonly container?: 'card' | 'section'
  readonly elevation?: 'none' | 'low' | 'med' | 'high'
  readonly className?: string
}

/** The texts Banner announces, to translate them in one place. */
export type BannerLabels = Pick<
  BannerProps<never>,
  'dismissLabel' | 'moreLabel' | 'lessLabel'
>

/** The English texts Banner uses when no others are given. */
export const defaultBannerLabels = {
  dismissLabel: 'Dismiss banner',
  moreLabel: 'Show more',
  lessLabel: 'Show less',
} satisfies Required<BannerLabels>

const tailwind = {
  root: 'grid min-w-0 overflow-hidden rounded-md bg-card text-sm text-card-foreground data-[container=section]:rounded-none data-[container=section]:border-x-0 data-[elevation=low]:shadow-sm data-[elevation=med]:shadow-md data-[elevation=high]:shadow-lg',
  header:
    'flex min-w-0 flex-wrap items-start gap-2 px-4 py-3 data-[status=info]:bg-primary/20 data-[status=warning]:bg-warning/20 data-[status=error]:bg-destructive/20 data-[status=success]:bg-success/20',
  icon: 'flex shrink-0 items-center data-[status=info]:text-primary data-[status=warning]:text-warning data-[status=error]:text-destructive data-[status=success]:text-success',
  body: 'grid min-w-34 flex-1',
  title: 'font-semibold',
  description: 'text-xs text-muted-foreground',
  end: 'flex shrink-0 items-center gap-1',
  action:
    'inline-grid size-7 place-items-center rounded-sm border-0 bg-transparent text-foreground outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring',
  panel: 'min-w-0 p-3 data-ending-style:invisible',
}

export const Banner = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    id,
    title,
    description,
    status,
    icon,
    dismissible,
    dismissLabel = defaultBannerLabels.dismissLabel,
    moreLabel = defaultBannerLabels.moreLabel,
    lessLabel = defaultBannerLabels.lessLabel,
    collapsible = true,
    endContent,
    children,
    container = 'card',
    elevation = 'none',
    className,
    ...options
  }: BannerProps<NoInfer<Msg>, R>,
  styles: typeof tailwind = tailwind,
) =>
  BannerBehavior(h, {
    ...options,
    props: options.props ?? {},
    key: options.key ?? id,
    view: ({ dismissed, root, dismiss, disclosure }) => {
      if (dismissed) return View.text('')
      const header = h.div
        .class(styles.header)
        .attrs({
          'data-slot': 'banner-header',
          'data-status': status,
          role: status === 'error' || status === 'warning' ? 'alert' : 'status',
        })
        .children(
          h.span
            .class(styles.icon)
            .attrs({ 'aria-hidden': 'true', 'data-status': status })
            .children(
              icon ??
                IconSvgBehavior(h, { icon: statusIcons[status], size: 'md' }),
            ),
          h.div.class(styles.body).children(
            h.div
              .class(styles.title)
              .attrs({ id: `${id}-title`, 'data-slot': 'banner-title' })
              .children(title),
            description === undefined
              ? undefined
              : h.div
                  .class(styles.description)
                  .attr('data-slot', 'banner-description')
                  .children(description),
          ),
          h.div.class(styles.end).children(
            endContent,
            collapsible && children !== undefined
              ? disclosure
                  .trigger(
                    h.button.class(styles.action).attrs({
                      'data-slot': 'banner-toggle',
                      'aria-label': disclosure.open ? lessLabel : moreLabel,
                    }),
                  )
                  .children(
                    IconSvgBehavior(h, {
                      icon: disclosure.open ? ChevronUp : ChevronDown,
                      size: 'sm',
                    }),
                  )
              : undefined,
            dismissible
              ? dismiss(
                  h.button.class(styles.action).attrs({
                    'data-slot': 'banner-dismiss',
                    'aria-label': dismissLabel,
                  }),
                ).children(IconSvgBehavior(h, { icon: X, size: 'sm' }))
              : undefined,
          ),
        )
      const panel = h.div
        .class(styles.panel)
        .attr('data-slot', 'banner-content')
      return root(
        h.section.class(cn(styles.root, className)).attrs({
          id,
          'aria-labelledby': `${id}-title`,
          'data-slot': 'banner',
          'data-container': container,
          'data-elevation': elevation,
        }),
      ).children(
        header,
        children === undefined
          ? undefined
          : collapsible
            ? disclosure.panel(panel)?.children(children)
            : panel.children(children),
      )
    },
  })
