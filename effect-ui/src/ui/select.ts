import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'
import type { SelectItem } from 'effect/ui/kit'

import { Check } from '../behaviors/icon-nodes'
import { SelectBehavior } from '../behaviors/select'
import { IconSvg } from './icon'
import { cn } from '../lib/cn'

type SelectOptions<Msg> = Parameters<typeof SelectBehavior<Msg>>[1]

const tailwind = {
  label: 'text-sm font-medium',
  trigger:
    'flex w-fit max-w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-2.5 py-1.5 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:cursor-not-allowed disabled:opacity-50 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-8 data-[variant=ghost]:bg-transparent data-[variant=ghost]:not-focus-visible:border-transparent data-[variant=ghost]:not-focus-visible:shadow-none data-[variant=ghost]:hover:bg-muted dark:bg-input/30 dark:hover:bg-input/50',
  value: 'min-w-0 truncate',
  icon: 'shrink-0 text-muted-foreground',
  backdrop: 'fixed inset-0 m-0 size-auto border-0 bg-transparent p-0',
  positioner:
    'm-0 w-max min-w-(--anchor-width) max-w-[min(var(--available-width),calc(100vw-1rem))] overflow-visible border-0 bg-transparent p-0',
  popup:
    'max-h-(--available-height) w-max min-w-[max(8rem,var(--anchor-width))] max-w-(--available-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md outline-none transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none',
  item: 'group relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm whitespace-nowrap outline-none select-none [&>span[aria-hidden=true]]:absolute [&>span[aria-hidden=true]]:end-2 data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50',
  groupLabel: 'px-2 py-1.5 text-xs text-muted-foreground',
  separator: 'my-1 h-px bg-border',
}

export const Select = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    label,
    ariaLabel = label,
    ariaDescribedBy,
    invalid,
    variant = 'default',
    size = 'default',
    className,
    direction,
    groupForItem,
    groupLabel,
    renderItem,
    ...options
  }: Omit<SelectOptions<Msg>, 'view' | 'fallback'> & {
    readonly label?: string
    readonly ariaLabel?: string
    readonly ariaDescribedBy?: string | undefined
    readonly invalid?: boolean
    readonly variant?: 'default' | 'ghost'
    readonly size?: 'default' | 'sm'
    readonly className?: string
    readonly direction?: 'ltr' | 'rtl'
    readonly groupForItem?: (item: SelectItem) => string
    readonly groupLabel?: (group: string) => string | undefined
    readonly renderItem?: (item: SelectItem) => View.Input<NoInfer<Msg>, R>
  },
  styles: typeof tailwind = tailwind,
) => {
  const { props } = options
  // The kit treats a selected `''` like a native select's empty option, as
  // nothing picked. An item with the value `''`, such as "Anyone", is a real
  // choice: it shows its label in the normal text color. Only no value shows
  // the placeholder.
  const pickedEmptyItem =
    props.multiple !== true &&
    props.value === '' &&
    props.items.some(item => item.value === '')
  const { placeholder: _placeholder, ...withoutPlaceholder } = props
  const filled = <
    B extends {
      readonly attr: (name: 'data-placeholder', value: undefined) => B
    },
  >(
    element: B,
  ) => (pickedEmptyItem ? element.attr('data-placeholder', undefined) : element)
  return SelectBehavior(h, {
    ...options,
    props: pickedEmptyItem ? withoutPlaceholder : props,
    view: select => {
      const itemView = (item: SelectItem) =>
        select
          .item({
            element: h.div.class(styles.item).attr('data-slot', 'select-item'),
            value: item.value,
          })
          .children(
            select.itemText(h.div).children(renderItem?.(item) ?? item.label),
            select
              .itemIndicator({ element: h.span, value: item.value })
              ?.children(
                IconSvg(h, { icon: Check, size: 'sm', className: 'size-4' }),
              ),
          )

      const groups = new Map<string, SelectItem[]>()
      if (groupForItem !== undefined) {
        for (const item of options.props.items) {
          const key = groupForItem(item)
          const items = groups.get(key)
          if (items === undefined) groups.set(key, [item])
          else items.push(item)
        }
      }
      const contents =
        groupForItem === undefined
          ? options.props.items.map(itemView)
          : Array.from(groups, ([group, items], index) => {
              const title = groupLabel?.(group) ?? group
              return [
                index === 0
                  ? undefined
                  : select.separator(h.div.class(styles.separator)),
                select.group({ element: h.div, group }).children(
                  select
                    .groupLabel({
                      element: h.div.class(styles.groupLabel),
                      group,
                    })
                    .children(title),
                  ...items.map(itemView),
                ),
              ]
            }).flat()

      return h.div.attrs({ 'data-slot': 'select', dir: direction }).children(
        label === undefined
          ? undefined
          : select.label(h.div.class(styles.label)).children(label),
        filled(
          select.trigger(
            h.button.class(cn(styles.trigger, className)).attrs({
              'aria-label': ariaLabel,
              'aria-describedby': ariaDescribedBy,
              'aria-invalid': invalid ? 'true' : undefined,
              'data-slot': 'select-trigger',
              'data-size': size,
              'data-variant': variant,
            }),
          ),
        ).children(
          filled(
            select.value(
              h.span.class(styles.value).attr('data-slot', 'select-value'),
            ),
          ),
          select.icon(h.span.class(styles.icon)).children(
            h.svg
              .attrs({
                width: '16',
                height: '16',
                viewBox: '0 0 24 24',
                fill: 'none',
                stroke: 'currentColor',
                'stroke-width': '2',
              })
              .children(h.path.attr('d', 'm6 9 6 6 6-6')),
          ),
        ),
        select.backdrop(h.div.class(styles.backdrop)),
        select.positioner(h.div.class(styles.positioner)).children(
          select
            .popup(
              h.div.class(styles.popup).attrs({
                'aria-label': ariaLabel,
                'data-slot': 'select-content',
              }),
            )
            .children(...contents),
        ),
      )
    },
  })
}
