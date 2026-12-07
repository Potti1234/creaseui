import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { ChevronDown } from '../behaviors/icon-nodes'
import { IconSvgBehavior } from '../behaviors/icon-svg'
import { linkTarget } from '../behaviors/link'
import { NavigationMenuBehavior } from '../behaviors/navigation-menu'
import { PopoverBehavior } from '../behaviors/popover'
import { cn } from '../lib/cn'

export type NavigationMenuLayout = 'inline' | 'scroll' | 'responsive'

type LinkItem<Msg, R> = {
  readonly key: string
  readonly label: View.Input<Msg, R>
  readonly href: string
  readonly active?: boolean
  readonly disabled?: boolean
  readonly target?: string
  readonly rel?: string
  /** Handle ordinary activations in the parent, for example with a client-side router. */
  readonly onNavigate?: NoInfer<Msg>
}
type Disclosure<Msg, R> = {
  readonly key: string
  readonly label: View.Input<Msg, R>
  readonly href?: never
  readonly children: View.Input<Msg, R>
  readonly defaultOpen?: boolean
  readonly open?: boolean
  readonly onOpenChange?: (open: boolean) => NoInfer<Msg>
  readonly openOnHover?: boolean
  readonly disabled?: boolean
}

export type NavigationMenuProps<Msg, R = never> = {
  readonly key?: string
  readonly label: string
  readonly entries: readonly (LinkItem<Msg, R> | Disclosure<Msg, R>)[]
  readonly layout?: NavigationMenuLayout
  readonly orientation?: 'horizontal' | 'vertical'
  readonly direction?: 'ltr' | 'rtl'
  readonly className?: string
}

const tailwind = {
  root: 'relative z-10 flex max-w-max flex-1 items-center justify-center data-[layout=scroll]:max-w-full data-[layout=scroll]:overflow-x-auto data-[layout=responsive]:max-w-full',
  list: 'group m-0 flex flex-1 list-none items-center justify-center gap-1 p-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[layout=scroll]:min-w-max data-[layout=scroll]:justify-start data-[layout=responsive]:max-md:flex-col data-[layout=responsive]:max-md:items-stretch',
  item: '',
  link: 'group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md border-0 bg-background px-4 py-2 text-start text-sm font-medium text-foreground no-underline transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-active:bg-accent/50 aria-disabled:opacity-50 data-open:bg-accent',
  panel:
    'grid gap-1 rounded-md border bg-popover p-2 text-popover-foreground shadow-md',
}

const panelSize: Html.Style = {
  width: 'max-content',
  minWidth: 'min(16rem, var(--available-width, 100vw))',
  maxWidth: 'var(--available-width, 100vw)',
  maxHeight: 'var(--available-height, 100dvh)',
  overflow: 'auto',
  overscrollBehavior: 'contain',
}

const navigationLink = <Msg, R>(
  h: Html.H<Msg>,
  item: LinkItem<Msg, R>,
  className: string,
) => {
  const anchor = h.a.class(className).attrs({
    href: item.disabled ? undefined : item.href,
    role: item.disabled ? 'link' : undefined,
    'aria-disabled': item.disabled ? 'true' : undefined,
    'data-slot': 'navigation-menu-link',
    ...linkTarget(item.target, item.rel),
  })
  const target = item.target?.toLowerCase() ?? ''
  if (
    item.disabled ||
    item.onNavigate === undefined ||
    (target !== '' && target !== '_self')
  )
    return anchor
  return anchor.on(
    'click',
    ({ button, alt, ctrl, meta, shift }) =>
      button === 0 && !alt && !ctrl && !meta && !shift
        ? item.onNavigate
        : undefined,
    { preventDefault: true },
  )
}

const navigationDisclosure = <Msg, R>(
  h: Html.H<Msg>,
  item: Disclosure<Msg, R>,
  styles: typeof tailwind,
  direction?: 'ltr' | 'rtl',
) =>
  PopoverBehavior<Msg, R>(h, {
    key: item.key,
    props: {
      defaultOpen: item.defaultOpen ?? false,
      open: item.open,
      side: 'bottom',
      align: 'start',
      positionMethod: 'fixed',
    },
    onEmit: event =>
      event._tag === 'Settled'
        ? undefined
        : item.onOpenChange?.(event._tag === 'RequestedOpen'),
    view: popover => {
      const trigger = popover
        .trigger({
          element: h.button.class(styles.link).attrs({
            id: h.id('navigation-menu-trigger', item.key),
            'data-slot': 'navigation-menu-trigger',
            'data-open': popover.open ? '' : undefined,
          }),
          disabled: item.disabled,
          openOnHover: item.openOnHover,
          closeDelay: 120,
        })
        .children(
          item.label,
          IconSvgBehavior(h, {
            icon: ChevronDown,
            size: '2xs',
            rotation: popover.open ? 180 : 0,
          }),
        )
      return h.div
        .attr('data-slot', 'navigation-menu-disclosure')
        .children(
          trigger,
          popover
            .portal(h.div.attr('dir', direction))
            ?.children(
              popover
                .positioner(h.div)
                .children(
                  popover
                    .popup(
                      h.div
                        .class(styles.panel)
                        .style(panelSize)
                        .attr('data-slot', 'navigation-menu-content'),
                    )
                    .attr('aria-labelledby', trigger.elementAttrs['id'])
                    .children(item.children),
                ),
            ),
        )
    },
  })

export const NavigationMenu = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    key,
    label,
    entries,
    layout = 'inline',
    orientation = 'horizontal',
    direction,
    className,
  }: NavigationMenuProps<NoInfer<Msg>, R>,
  styles: typeof tailwind = tailwind,
) =>
  NavigationMenuBehavior<Msg, R>(h, {
    props: { orientation, value: null },
    key: key ?? label,
    view: menu =>
      menu
        .root(
          h.nav.class(cn(styles.root, className)).attrs({
            'data-slot': 'navigation-menu',
            'aria-label': label,
            dir: direction,
            'data-layout': layout,
          }),
        )
        .children(
          menu
            .list(
              h.ul.class(styles.list).attrs({
                'data-slot': 'navigation-menu-list',
                'data-orientation': orientation,
                'data-layout': layout,
              }),
            )
            .children(
              entries.map(item =>
                menu
                  .item(
                    h.li
                      .key(item.key)
                      .class(styles.item)
                      .attr('data-slot', 'navigation-menu-item'),
                  )
                  .children(
                    item.href !== undefined
                      ? menu
                          .link({
                            element: navigationLink(h, item, styles.link),
                            active: !item.disabled && item.active === true,
                          })
                          .children(item.label)
                      : navigationDisclosure(h, item, styles, direction),
                  ),
              ),
            ),
        ),
  })
