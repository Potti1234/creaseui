import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'
import type { ComboboxItem } from 'effect/ui/kit'

import { ComboboxBehavior } from '../behaviors/combobox'
import { Check } from '../behaviors/icon-nodes'
import { IconSvg } from './icon'

type ComboboxOptions<Msg> = Parameters<typeof ComboboxBehavior<Msg>>[1]
const tailwind = {
  group:
    "relative flex h-9 w-full min-w-0 items-center gap-2 border-b px-3 before:shrink-0 before:text-sm before:text-muted-foreground before:content-['⌕'] data-disabled:opacity-50 data-invalid:border-destructive",
  multipleGroup:
    'flex w-full min-w-0 flex-wrap items-center gap-1 rounded-md border bg-transparent px-1.5 py-1 data-invalid:border-destructive',
  inputGroupControl:
    'flex h-full min-w-0 flex-1 flex-wrap items-center gap-1 px-2.5',
  input:
    'flex h-10 w-full min-w-0 flex-1 rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50',
  chips: 'flex min-w-0 flex-1 flex-wrap items-center gap-1',
  chip: 'inline-flex items-center gap-1 rounded bg-muted px-1.5 py-0.5 text-xs',
  chipRemove:
    'grid size-5 place-items-center rounded hover:bg-background focus-visible:outline-2',
  trigger:
    'ml-1 grid size-6 place-items-center rounded text-muted-foreground hover:text-foreground focus-visible:outline-2',
  positioner:
    'm-0 w-(--anchor-width) overflow-visible border-0 bg-transparent p-0',
  popup:
    'mt-1 max-h-(--available-height) overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md',
  groupLabel: 'px-2 py-1.5 text-xs font-medium text-muted-foreground',
  empty: 'px-2 py-1.5 text-sm text-muted-foreground empty:hidden',
  item: 'flex cursor-default items-center justify-between rounded-sm px-2 py-1.5 text-sm data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50',
}

export const Combobox = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    label,
    placeholder,
    emptyText = 'No results found.',
    showTrigger = false,
    triggerLabel = 'Show options',
    invalid = false,
    inInputGroup = false,
    renderItem,
    ...options
  }: Omit<ComboboxOptions<Msg>, 'view' | 'fallback'> & {
    readonly label: string
    readonly placeholder?: string
    readonly emptyText?: string
    readonly showTrigger?: boolean
    /** Accessible name of the trigger button. */
    readonly triggerLabel?: string
    /** Marks the input `aria-invalid` and styles the field as an error. */
    readonly invalid?: boolean
    /** Draws the field as an InputGroup control, without its own border. */
    readonly inInputGroup?: boolean
    /** An item's content in the list; its label when left out. */
    readonly renderItem?: (item: ComboboxItem) => View.Input<NoInfer<Msg>, R>
  },
  styles: typeof tailwind = tailwind,
) =>
  ComboboxBehavior(h, {
    ...options,
    view: combobox => {
      const item = (entry: (typeof combobox.items)[number]) =>
        combobox
          .item({
            element: h.div.key(`item:${entry.value}`).class(styles.item),
            value: entry.value,
          })
          .children(
            renderItem === undefined ? entry.label : renderItem(entry),
            combobox
              .itemIndicator({
                element: h.span.attr('aria-hidden', 'true'),
                value: entry.value,
              })
              ?.children(
                IconSvg(h, { icon: Check, size: 'sm', className: 'size-4' }),
              ),
          )
      // In an InputGroup the field is the group's control; the wrapper only
      // holds it and the popup and stays out of the group's flex layout.
      return (
        inInputGroup ? h.div.style({ display: 'contents' }) : h.div
      ).children(
        combobox
          .inputGroup(
            h.div
              .class(
                inInputGroup
                  ? styles.inputGroupControl
                  : options.props.multiple === true
                    ? styles.multipleGroup
                    : styles.group,
              )
              .attrs({
                'data-slot': inInputGroup ? 'input-group-control' : 'combobox',
                'data-invalid': invalid ? '' : undefined,
              }),
          )
          .children(
            combobox.chips(h.div.class(styles.chips)).children(
              combobox.multiple
                ? combobox.selectedItems.map(({ value, label }) =>
                    combobox
                      .chip({
                        value,
                        element: h.div
                          .key(value)
                          .class(styles.chip)
                          .attr('data-slot', 'combobox-chip'),
                      })
                      .children(
                        label,
                        combobox
                          .chipRemove({
                            value,
                            element: h.button.class(styles.chipRemove),
                          })
                          .children('×'),
                      ),
                  )
                : undefined,
              combobox.input(
                h.input.class(styles.input).attrs({
                  'aria-label': label,
                  placeholder,
                  'aria-invalid': invalid ? 'true' : undefined,
                }),
              ),
            ),
            showTrigger
              ? combobox
                  .trigger(
                    h.button
                      .class(styles.trigger)
                      .attr('aria-label', triggerLabel),
                  )
                  .children(
                    h.svg
                      .attrs({
                        width: '16',
                        height: '16',
                        viewBox: '0 0 24 24',
                        'aria-hidden': 'true',
                        fill: 'none',
                        stroke: 'currentColor',
                        'stroke-width': '2',
                      })
                      .children(h.path.attr('d', 'm6 9 6 6 6-6')),
                  )
              : undefined,
          ),
        combobox.positioner(h.div.class(styles.positioner)).children(
          combobox.popup(h.div.class(styles.popup)).children(
            combobox.empty(h.div.class(styles.empty)).children(emptyText),
            combobox.list(h.div).children(
              ...combobox.groups.map(({ key, items }) =>
                key === undefined
                  ? items.map(item)
                  : combobox
                      .group({
                        group: key,
                        element: h.div.key(`group:${key}`),
                      })
                      .children(
                        combobox
                          .groupLabel({
                            group: key,
                            element: h.div.class(styles.groupLabel),
                          })
                          .children(key),
                        items.map(item),
                      ),
              ),
            ),
          ),
        ),
      )
    },
  })
