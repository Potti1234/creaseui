import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { cn } from '../lib/cn'

export type BreadcrumbTrailItem =
  | { readonly kind: 'link'; readonly label: string; readonly href: string }
  | { readonly kind: 'page'; readonly label: string }
  | { readonly kind: 'ellipsis'; readonly label?: string }

const omittedText = ({ count }: { readonly count: number }) =>
  `${count} omitted levels`

export const collapseBreadcrumbItems = (
  items: readonly BreadcrumbTrailItem[],
  maxItems = 4,
  omittedLabel: (args: { readonly count: number }) => string = omittedText,
): readonly BreadcrumbTrailItem[] => {
  const limit = Math.max(
    3,
    Math.floor(Number.isFinite(maxItems) ? maxItems : 4),
  )
  const first = items[0]
  if (
    first === undefined ||
    items.length <= limit ||
    items.some(item => item.kind === 'ellipsis')
  )
    return items
  return [
    first,
    {
      kind: 'ellipsis',
      label: omittedLabel({ count: items.length - limit + 1 }),
    },
    ...items.slice(-(limit - 2)),
  ]
}

type Classes = Partial<
  Record<
    'root' | 'list' | 'item' | 'link' | 'page' | 'separator' | 'ellipsis',
    string
  >
>

export type BreadcrumbProps<Msg, R = never> = {
  readonly items: readonly BreadcrumbTrailItem[]
  /** Accessible name of the navigation; `Breadcrumb` by default. */
  readonly ariaLabel?: string
  readonly maxItems?: number
  readonly direction?: 'ltr' | 'rtl'
  readonly separator?: View.Input<Msg, R>
  readonly className?: string
  /**
   * Accessible name of the ellipsis that `maxItems` puts in place of hidden
   * levels, from their count; `{count} omitted levels` by default.
   */
  readonly omittedLabel?: (args: { readonly count: number }) => string
  /** Accessible name of an ellipsis item without a label; `More levels` by default. */
  readonly moreLabel?: string
}

/** The texts Breadcrumb announces, to translate them in one place. */
export type BreadcrumbLabels = Pick<
  BreadcrumbProps<never>,
  'ariaLabel' | 'omittedLabel' | 'moreLabel'
>

/** The English texts Breadcrumb uses when no others are given. */
export const defaultBreadcrumbLabels = {
  ariaLabel: 'Breadcrumb',
  omittedLabel: omittedText,
  moreLabel: 'More levels',
} satisfies Required<BreadcrumbLabels>

export const BreadcrumbBehavior = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    items,
    ariaLabel = defaultBreadcrumbLabels.ariaLabel,
    maxItems,
    direction,
    separator,
    className,
    omittedLabel = defaultBreadcrumbLabels.omittedLabel,
    moreLabel = defaultBreadcrumbLabels.moreLabel,
  }: BreadcrumbProps<NoInfer<Msg>, R>,
  styles: Classes = {},
) => {
  const trail = collapseBreadcrumbItems(items, maxItems, omittedLabel)
  return h.nav
    .class(cn(styles.root, className))
    .attrs({
      'aria-label': ariaLabel,
      dir: direction,
      'data-slot': 'breadcrumb',
    })
    .children(
      h.ol
        .class(styles.list)
        .attrs({ 'data-slot': 'breadcrumb-list', role: 'list' })
        .children(
          trail.flatMap((item, index) => [
            index === 0
              ? undefined
              : h.li
                  .class(styles.separator)
                  .attrs({
                    role: 'presentation',
                    'aria-hidden': 'true',
                    'data-slot': 'breadcrumb-separator',
                  })
                  .children(separator ?? (direction === 'rtl' ? '‹' : '›')),
            h.li
              .class(styles.item)
              .attr('data-slot', 'breadcrumb-item')
              .children(
                item.kind === 'link'
                  ? h.a
                      .class(styles.link)
                      .attrs({
                        href: item.href,
                        'data-slot': 'breadcrumb-link',
                      })
                      .children(item.label)
                  : item.kind === 'page'
                    ? h.span
                        .class(styles.page)
                        .attrs({
                          'aria-current': 'page',
                          'data-slot': 'breadcrumb-page',
                        })
                        .children(item.label)
                    : h.span
                        .class(styles.ellipsis)
                        .attrs({
                          'data-slot': 'breadcrumb-ellipsis',
                          role: 'img',
                          'aria-label': item.label ?? moreLabel,
                        })
                        .children('…'),
              ),
          ]),
        ),
    )
}
