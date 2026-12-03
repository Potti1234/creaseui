import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { ExternalLink } from './icon-nodes'
import { IconSvgBehavior } from './icon-svg'
import { TextBehavior, type TextProps } from './text'
import { cn } from '../lib/cn'

export const linkTarget = (
  target: string | undefined,
  rel: string | undefined,
) => ({
  target,
  rel:
    target === '_blank'
      ? [
          ...new Set([
            ...(rel?.split(/\s+/).filter(Boolean) ?? []),
            'noopener',
            'noreferrer',
          ]),
        ].join(' ')
      : rel,
})

export type LinkProps<Msg, R = never> = Pick<
  TextProps<Msg, R>,
  'type' | 'size' | 'color' | 'weight' | 'display' | 'maxLines'
> & {
  readonly children: View.Input<Msg, R>
  readonly href?: string
  readonly label?: string
  /** `plain` puts the children straight into the `<a>` (no text span, no
   *  accent color, no hover underline) and renders it as a block: for a card,
   *  row or tile that is a link as a whole. The text options (`type`, `size`,
   *  `color`, `weight`, `display`, `maxLines`) then do not apply. */
  readonly variant?: 'default' | 'underlined' | 'plain'
  readonly hasUnderline?: boolean
  readonly disabled?: boolean
  readonly external?: boolean
  readonly newTabLabel?: string
  readonly target?: string
  readonly rel?: string
  readonly download?: string
  readonly onClick?: Msg
  readonly standalone?: boolean
  readonly className?: string
}

type Classes = Partial<Record<'root' | 'plain' | 'newTabLabel', string>>

const isChildList = <Msg, R>(
  children: View.Input<Msg, R>,
): children is View.Children<Msg, R> => Array.isArray(children)
/* A plain link holds its children itself; an element's child list does not
   take a nested list, so a list of children is spread into it. */
const childList = <Msg, R>(
  children: View.Input<Msg, R>,
): View.Children<Msg, R> => (isChildList(children) ? children : [children])

export const LinkBehavior = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    href,
    label,
    variant,
    hasUnderline,
    disabled,
    external,
    newTabLabel = '(opens in new tab)',
    target,
    rel,
    download,
    onClick,
    standalone,
    className,
    color = 'accent',
    type,
    children,
    ...format
  }: LinkProps<NoInfer<Msg>, R>,
  styles: Classes = {},
) => {
  const externalLink = href !== undefined && external === true
  const attributes = {
    'data-slot': 'link',
    'data-variant': variant ?? 'default',
    'data-underline': variant === 'underlined' || hasUnderline ? '' : undefined,
    'aria-label':
      label === undefined
        ? undefined
        : externalLink
          ? `${label} ${newTabLabel}`
          : label,
    'aria-disabled': disabled ? 'true' : undefined,
  } as const
  const plain = variant === 'plain'
  const rootClass = cn(
    plain ? (styles.plain ?? styles.root) : styles.root,
    className,
  )
  const content = [
    ...(plain
      ? childList(children)
      : [
          TextBehavior(h, {
            ...format,
            type: type ?? (standalone === true ? 'body' : 'inherit'),
            color,
            children,
          }),
        ]),
    externalLink
      ? IconSvgBehavior(h, { icon: ExternalLink, size: '2xs' })
      : undefined,
    externalLink && label === undefined
      ? h.span.class(styles.newTabLabel).children(newTabLabel)
      : undefined,
  ]
  if (href === undefined) {
    return h.button
      .class(rootClass)
      .attrs({
        ...attributes,
        type: 'button',
      })
      .disabled(disabled === true)
      .on('click', () => (disabled ? undefined : onClick))
      .children(content)
  }
  return h.a
    .class(rootClass)
    .attrs({
      ...attributes,
      role: disabled ? 'link' : undefined,
      href: disabled ? undefined : href,
      ...linkTarget(
        disabled ? undefined : externalLink ? '_blank' : target,
        disabled ? undefined : rel,
      ),
      download: disabled ? undefined : download,
      tabindex: disabled ? '-1' : undefined,
    })
    .on('click', () => (disabled ? undefined : onClick))
    .children(content)
}
