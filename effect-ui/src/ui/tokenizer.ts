import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { Search, X } from '../behaviors/icon-nodes'
import { IconSvgBehavior } from '../behaviors/icon-svg'
import { TokenizerBehavior } from '../behaviors/tokenizer'
import { cn } from '../lib/cn'

type Options<Msg> = Parameters<typeof TokenizerBehavior<Msg>>[1]
export type TokenizerProps<Msg, R = never> = Omit<
  Options<Msg>,
  'view' | 'fallback'
> & {
  readonly id: string
  readonly label: string
  readonly labelHidden?: boolean
  readonly description?: string
  readonly optional?: boolean
  readonly placeholder?: string
  /** Text when no option matches; `No options found.` by default. */
  readonly emptyText?: string
  readonly showSearchIcon?: boolean
  readonly showClear?: boolean
  readonly tokenOverflowBehavior?: 'none' | 'unfocusedInline' | 'unfocusedLayer'
  readonly endContent?: View.Input<Msg, R>
  readonly resultCount?: string
  readonly size?: 'sm' | 'md' | 'lg'
  readonly width?: number | string
  readonly status?: {
    readonly type: 'error' | 'warning' | 'success'
    readonly message: string
  }
  readonly statusVariant?: 'attached' | 'detached' | 'tooltip'
  readonly className?: string
  /** Marker after an optional field's label; `(optional)` by default. */
  readonly optionalLabel?: string
  /** Marker after a required field's label; `(required)` by default. */
  readonly requiredLabel?: string
  /** Accessible name of a token's remove button; `Remove {item}` by default. */
  readonly removeLabel?: (args: { readonly item: string }) => string
  /** Accessible name of the clear button; `Clear {label}` by default. */
  readonly clearLabel?: string
  /** Text of the option that creates a token; `Create “{item}”` by default. */
  readonly createLabel?: (args: { readonly item: string }) => string
}

/** The texts Tokenizer shows and announces, to translate them in one place. */
export type TokenizerLabels = Pick<
  TokenizerProps<never>,
  | 'emptyText'
  | 'optionalLabel'
  | 'requiredLabel'
  | 'removeLabel'
  | 'clearLabel'
  | 'createLabel'
>

/**
 * The English texts Tokenizer uses when no others are given. The clear
 * button's name, `Clear {label}`, depends on the field's label.
 */
export const defaultTokenizerLabels = {
  emptyText: 'No options found.',
  optionalLabel: '(optional)',
  requiredLabel: '(required)',
  removeLabel: ({ item }) => `Remove ${item}`,
  createLabel: ({ item }) => `Create “${item}”`,
} satisfies Required<Omit<TokenizerLabels, 'clearLabel'>>

const tailwind = {
  root: 'grid min-w-0 gap-1.5 text-sm',
  label: 'font-medium',
  hiddenLabel: 'sr-only',
  description: 'text-sm text-muted-foreground',
  group:
    'group/tokenizer relative flex min-w-0 cursor-text items-center gap-1 rounded-md border border-input bg-transparent px-[calc(0.25rem-1px)] py-[calc(0.25rem-1px)] shadow-xs transition-[color,box-shadow] outline-none hover:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--input)_30%,transparent)] focus-within:border-ring focus-within:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--ring)_50%,transparent)] data-disabled:cursor-default data-disabled:opacity-50 data-invalid:border-destructive dark:bg-input/30 data-[size=sm]:min-h-8 data-[size=md]:min-h-9 data-[size=lg]:min-h-10',
  chips:
    'flex min-w-0 flex-1 flex-wrap items-center gap-1 group-not-focus-within/tokenizer:data-overflow:flex-nowrap group-not-focus-within/tokenizer:data-overflow:overflow-hidden',
  chip: 'inline-flex h-6 max-w-full shrink-0 items-center gap-1 overflow-hidden rounded-[4px] bg-muted px-2 text-xs font-medium whitespace-nowrap text-foreground',
  chipText: 'min-w-0 truncate',
  chipRemove:
    'inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-inherit outline-none transition-colors hover:bg-accent-foreground/10 disabled:cursor-default [&>svg]:size-3',
  input:
    'block min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-default data-invalid:text-muted-foreground',
  icon: 'shrink-0 text-muted-foreground',
  clear:
    'inline-grid size-6 shrink-0 place-items-center rounded-md border-0 bg-transparent text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
  resultCount: 'shrink-0 text-xs text-muted-foreground',
  positioner:
    'm-0 min-w-(--anchor-width) max-w-[calc(100vw-1rem)] overflow-visible border-0 bg-transparent p-0',
  popup:
    'mt-1 grid max-h-(--available-height) min-w-44 overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-ending-style:invisible',
  list: 'grid min-w-0 overflow-y-auto',
  item: 'flex min-w-0 cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground',
  empty: 'px-2 py-2 text-sm text-muted-foreground empty:hidden',
  status:
    'rounded-md px-2 py-1 text-xs data-[type=error]:text-destructive data-[type=success]:text-success data-[type=warning]:text-warning data-[variant=attached]:bg-muted',
}

export const Tokenizer = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    id,
    label,
    labelHidden,
    description,
    optional,
    placeholder,
    emptyText = defaultTokenizerLabels.emptyText,
    showSearchIcon,
    showClear,
    tokenOverflowBehavior = 'none',
    endContent,
    resultCount,
    size = 'md',
    width,
    status,
    statusVariant = 'attached',
    className,
    optionalLabel = defaultTokenizerLabels.optionalLabel,
    requiredLabel = defaultTokenizerLabels.requiredLabel,
    removeLabel = defaultTokenizerLabels.removeLabel,
    clearLabel = `Clear ${label}`,
    createLabel = defaultTokenizerLabels.createLabel,
    ...options
  }: TokenizerProps<NoInfer<Msg>, R>,
  styles: typeof tailwind = tailwind,
) => {
  const { required, disabled, readOnly, dir, value } = options.props
  const statusId = `${id}-status`
  const descriptionId = `${id}-description`
  const describedBy =
    [
      description === undefined ? undefined : descriptionId,
      status === undefined ? undefined : statusId,
    ]
      .filter(Boolean)
      .join(' ') || undefined
  return TokenizerBehavior(h, {
    ...options,
    key: options.key ?? id,
    props: { ...options.props, id },
    view: ({ combobox, clear, openOnFocus, created, atMax }) =>
      h.div
        .class(cn(styles.root, className))
        .attrs({ 'data-slot': 'tokenizer', dir })
        .style({
          width: typeof width === 'number' ? `${width}px` : width,
          maxWidth: '100%',
        })
        .children(
          h.label
            .class(labelHidden ? styles.hiddenLabel : styles.label)
            .attr('for', id)
            .children(
              label,
              optional
                ? ` ${optionalLabel}`
                : required
                  ? ` ${requiredLabel}`
                  : undefined,
            ),
          description === undefined
            ? undefined
            : h.p
                .class(styles.description)
                .attr('id', descriptionId)
                .children(description),
          combobox
            .inputGroup(
              h.div.class(styles.group).attrs({
                'data-slot': 'tokenizer-group',
                'data-invalid': status?.type === 'error' ? '' : undefined,
                'data-size': size,
              }),
            )
            .children(
              showSearchIcon
                ? IconSvgBehavior(h, {
                    icon: Search,
                    size: 'sm',
                    className: styles.icon,
                  })
                : undefined,
              combobox
                .chips(
                  h.div.class(styles.chips).attrs({
                    'data-slot': 'tokenizer-chips',
                    'data-overflow':
                      tokenOverflowBehavior === 'none'
                        ? undefined
                        : tokenOverflowBehavior,
                  }),
                )
                .children(
                  combobox.selectedItems.map(({ label, value }) =>
                    combobox
                      .chip({
                        value,
                        element: h.div
                          .key(value)
                          .class(styles.chip)
                          .attr('data-slot', 'tokenizer-token'),
                      })
                      .children(
                        h.span.class(styles.chipText).children(label),
                        disabled || readOnly
                          ? undefined
                          : combobox
                              .chipRemove({
                                value,
                                element: h.button
                                  .class(styles.chipRemove)
                                  .attrs({
                                    'data-slot': 'tokenizer-token-remove',
                                    'aria-label': removeLabel({ item: label }),
                                  }),
                              })
                              .children(
                                IconSvgBehavior(h, { icon: X, size: '2xs' }),
                              ),
                      ),
                  ),
                  openOnFocus(
                    combobox.input(
                      h.input.class(styles.input).attrs({
                        'data-slot': 'tokenizer-input',
                        'aria-describedby': describedBy,
                        'aria-invalid':
                          status?.type === 'error' ? 'true' : undefined,
                        placeholder:
                          value.length === 0 ? placeholder : undefined,
                        title:
                          statusVariant === 'tooltip'
                            ? status?.message
                            : undefined,
                      }),
                    ),
                  ),
                ),
              showClear && value.length > 0
                ? clear(
                    h.button
                      .class(styles.clear)
                      .attrs({
                        type: 'button',
                        'aria-label': clearLabel,
                        'data-slot': 'tokenizer-clear',
                      })
                      .disabled(disabled === true || readOnly === true),
                  ).children(IconSvgBehavior(h, { icon: X, size: 'sm' }))
                : undefined,
              resultCount === undefined
                ? undefined
                : h.span.class(styles.resultCount).children(resultCount),
              endContent,
            ),
          atMax
            ? undefined
            : combobox.positioner(h.div.class(styles.positioner)).children(
                combobox
                  .popup(
                    h.div
                      .class(styles.popup)
                      .attr('data-slot', 'tokenizer-popup'),
                  )
                  .children(
                    combobox
                      .empty(h.div.class(styles.empty))
                      .children(emptyText),
                    combobox
                      .list(
                        h.div
                          .class(styles.list)
                          .attr('data-slot', 'tokenizer-options'),
                      )
                      .children(
                        combobox.items.map(item =>
                          combobox
                            .item({
                              value: item.value,
                              element: h.div
                                .key(item.value)
                                .class(styles.item)
                                .attrs({
                                  'data-slot': 'tokenizer-option',
                                  'data-create':
                                    item.value === created ? '' : undefined,
                                }),
                            })
                            .children(
                              item.value === created
                                ? createLabel({ item: item.label })
                                : item.label,
                            ),
                        ),
                      ),
                  ),
              ),
          status === undefined
            ? undefined
            : h.p
                .class(
                  statusVariant === 'tooltip'
                    ? styles.hiddenLabel
                    : styles.status,
                )
                .attrs({
                  id: statusId,
                  'data-slot': 'tokenizer-status',
                  'data-type': status.type,
                  'data-variant': statusVariant,
                })
                .children(status.message),
        ),
  })
}
