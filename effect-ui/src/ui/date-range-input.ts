import type { Html } from 'effect/ui/html'

import type { CalendarRange } from '../behaviors/calendar'
import { DateRangeInputBehavior } from '../behaviors/date-range-input'
import type {
  FieldStatusProps,
  FieldStatusType,
} from '../behaviors/field-status'
import {
  Calendar,
  CircleCheck,
  OctagonX,
  TriangleAlert,
} from '../behaviors/icon-nodes'
import { IconSvgBehavior, type IconNode } from '../behaviors/icon-svg'
import { calendarClasses, calendarView, type CalendarLabels } from './calendar'
import { FieldStatus } from './field-status'
import { cn } from '../lib/cn'

type Options<Msg> = Parameters<typeof DateRangeInputBehavior<Msg>>[1]
const tailwind = {
  root: 'grid min-w-0 gap-2 text-sm',
  label:
    'flex w-fit items-center gap-2 text-sm leading-none font-medium select-none',
  description: 'm-0 text-sm text-muted-foreground',
  row: 'relative flex h-8 min-w-45 items-center gap-2 rounded-md border border-input data-[status=warning]:border-warning data-[status=success]:border-success bg-transparent px-2 py-1 shadow-xs transition-[color,box-shadow] outline-none focus-within:border-ring focus-within:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--ring)_50%,transparent)] hover:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--input)_30%,transparent)] aria-disabled:cursor-not-allowed aria-disabled:opacity-50 data-[invalid=true]:border-destructive dark:bg-input/30 dark:data-[invalid=true]:focus-within:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--destructive)_40%,transparent)] data-[invalid=true]:focus-within:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--destructive)_20%,transparent)]',
  toggle:
    'inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent [&>svg]:size-4',
  trigger:
    'block min-w-0 flex-1 cursor-pointer overflow-hidden bg-transparent text-start text-sm text-nowrap text-ellipsis outline-none disabled:cursor-default data-placeholder:text-muted-foreground',
  panel:
    'z-50 max-h-(--available-height) w-auto max-w-[calc(100vw-2rem)] overflow-auto rounded-md border bg-popover p-0 text-popover-foreground shadow-md outline-none transition duration-200 ease-out data-ending-style:invisible',
  clear:
    'inline-flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring [&>svg]:size-3.5',
  presets:
    'grid min-w-0 grid-cols-2 gap-1 border-b border-input p-3 sm:flex sm:min-w-35 sm:flex-col sm:border-e sm:border-b-0',
  preset:
    'block w-full cursor-pointer rounded-md bg-transparent px-2 py-1 text-start text-sm text-foreground outline-none transition-colors hover:bg-accent disabled:cursor-default disabled:text-muted-foreground disabled:opacity-50 aria-[current=true]:bg-accent aria-[current=true]:text-accent-foreground',
  statusIcon:
    'inline-flex shrink-0 items-center data-[type=error]:text-destructive data-[type=warning]:text-warning data-[type=success]:text-success [&>svg]:size-4',
}
/* Parts added after the other design systems mapped their styles: a system
   that leaves them out gets the Tailwind classes. */
type AddedPart = 'toggle' | 'statusIcon'
type Styles = Omit<typeof tailwind, AddedPart> &
  Partial<Pick<typeof tailwind, AddedPart>>

const statusIcons = {
  error: OctagonX,
  warning: TriangleAlert,
  success: CircleCheck,
} satisfies Record<FieldStatusType, IconNode>

/** A validation status: its type picks the wrapper border and the icon
 *  inside the wrapper; `message`, `variant`, `announcement` and `className`
 *  go to `FieldStatus`. */
export type DateRangeInputStatus<Msg, R = never> = Omit<
  FieldStatusProps<Msg, R>,
  'id'
>

export type DateRangePreset = {
  readonly label: string
  readonly value: typeof CalendarRange.Type
}

export type DateRangeInputProps<Msg, R = never> = Omit<
  Options<Msg>,
  'view' | 'fallback'
> & {
  readonly id: string
  readonly label: string
  readonly placeholder?: string
  readonly description?: string
  /** Validation status, rendered through `FieldStatus` below the wrapper
   *  with its icon inside the wrapper. An `error` sets `aria-invalid`. */
  readonly status?: DateRangeInputStatus<NoInfer<Msg>, R> | undefined
  readonly clearable?: boolean
  /** Accessible name of the clear button; `Clear <label>` by default. */
  readonly clearLabel?: string
  /** Texts of the calendar in the panel. */
  readonly calendarLabels?: CalendarLabels
  /** Marks the field invalid; `true` for an `error` status by default. */
  readonly invalid?: boolean
  /** Accessible name of the calendar button while the panel is closed. */
  readonly openCalendarLabel?: string
  /** Accessible name of the calendar button while the panel is open. */
  readonly closeCalendarLabel?: string
  readonly className?: string
  readonly direction?: 'ltr' | 'rtl' | undefined
  readonly presets?: readonly DateRangePreset[]
  readonly startName?: string
  readonly endName?: string
  readonly form?: string
}

/** The texts Date Range Input shows and announces, to translate them in one place. */
export type DateRangeInputLabels = Pick<
  DateRangeInputProps<never>,
  | 'placeholder'
  | 'clearLabel'
  | 'openCalendarLabel'
  | 'closeCalendarLabel'
  | 'calendarLabels'
>

/**
 * The English texts Date Range Input uses when no others are given. The
 * clear button's name, `Clear <label>`, depends on the field's label; the
 * calendar keeps its own English defaults.
 */
export const defaultDateRangeInputLabels = {
  placeholder: 'Select date range',
  openCalendarLabel: 'Open calendar',
  closeCalendarLabel: 'Close calendar',
} satisfies Required<
  Omit<DateRangeInputLabels, 'clearLabel' | 'calendarLabels'>
>

export const DateRangeInput = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    id,
    label,
    placeholder = defaultDateRangeInputLabels.placeholder,
    description,
    status,
    clearable,
    clearLabel = `Clear ${label}`,
    invalid = status?.type === 'error',
    openCalendarLabel = defaultDateRangeInputLabels.openCalendarLabel,
    closeCalendarLabel = defaultDateRangeInputLabels.closeCalendarLabel,
    calendarLabels,
    className,
    direction,
    startName,
    endName,
    form,
    presets = [],
    ...options
  }: DateRangeInputProps<Msg, R>,
  styles: Styles = tailwind,
  calendarStyles: typeof calendarClasses = calendarClasses,
  renderStatus: typeof FieldStatus = FieldStatus,
) => {
  const { value, locale, disabled, readOnly, min, max } = options.props.calendar
  const descId = description === undefined ? undefined : `${id}-description`
  const statusId = status === undefined ? undefined : `${id}-status`
  const formatter = new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeZone: 'UTC',
  })
  const dates = value === null ? undefined : [value.start, value.end].sort()
  const display =
    value === null
      ? placeholder
      : formatter.formatRange(
          new Date((dates?.[0] ?? value.start) + 'T00:00:00Z'),
          new Date((dates?.[1] ?? value.end) + 'T00:00:00Z'),
        )
  const hidden = (name: string | undefined, value: string | undefined) =>
    name === undefined
      ? undefined
      : h.input
          .attrs({ type: 'hidden', name, form })
          .disabled(disabled === true)
          .value(value ?? '')

  return DateRangeInputBehavior(h, {
    ...options,
    /* Both triggers place the panel below the text button. */
    props: { anchor: id, ...options.props },
    key: options.key ?? id,
    view: ({ popup, calendar, preset }) =>
      h.div
        .class(cn(styles.root, className))
        .attrs({ 'data-slot': 'date-range-input', dir: direction })
        .children(
          h.label.class(styles.label).attr('for', id).children(label),
          h.div
            .class(styles.row)
            .attrs({
              'data-slot': 'date-range-input-wrapper',
              'data-invalid': invalid ? 'true' : 'false',
              'data-status': status?.type,
            })
            .children(
              /* Foldkit's icon button: a second toggle for the pointer, out
                 of the tab order beside the text button. */
              popup
                .trigger({
                  element: h.button
                    .class(styles.toggle ?? tailwind.toggle)
                    .attrs({
                      id: `${id}-calendar-toggle`,
                      tabindex: '-1',
                      'data-slot': 'date-range-input-toggle',
                      'aria-label': popup.open
                        ? closeCalendarLabel
                        : openCalendarLabel,
                    }),
                  disabled: disabled === true,
                })
                .children(IconSvgBehavior(h, { icon: Calendar, size: 'sm' })),
              popup.trigger({
                element: h.button
                  .class(styles.trigger)
                  .attrs({
                    id,
                    'data-slot': 'date-range-input-trigger',
                    'data-placeholder': value === null ? '' : undefined,
                    'aria-label': `${label}, ${display}`,
                    'aria-invalid': invalid ? 'true' : undefined,
                    'aria-describedby':
                      [descId, statusId].filter(Boolean).join(' ') || undefined,
                  })
                  .children(display),
                disabled: disabled === true,
              }),
              clearable && value !== null && !disabled && !readOnly
                ? preset(
                    h.button.class(styles.clear).attr('aria-label', clearLabel),
                    null,
                  ).children('×')
                : undefined,
              status === undefined
                ? undefined
                : h.span
                    .class(styles.statusIcon ?? tailwind.statusIcon)
                    .attrs({
                      'aria-hidden': 'true',
                      'data-slot': 'date-range-input-status-icon',
                      'data-type': status.type,
                    })
                    .children(
                      IconSvgBehavior(h, {
                        icon: statusIcons[status.type],
                        size: 'sm',
                      }),
                    ),
            ),
          status === undefined
            ? undefined
            : renderStatus(h, { ...status, id: `${id}-status` }),
          popup.portal(h.div)?.children(
            popup.backdrop(h.div),
            popup.positioner(h.div).children(
              popup
                .popup(
                  h.div
                    .attr('aria-label', label)
                    .class(styles.panel)
                    .attr('data-slot', 'date-range-input-content'),
                )
                .children(
                  h.div
                    .class('flex flex-col sm:flex-row')
                    .attr('data-slot', 'popover-layout')
                    .children(
                      presets.length === 0
                        ? undefined
                        : h.div.class(styles.presets).children(
                            presets.map(({ label, value }, index) =>
                              preset(
                                h.button
                                  .key(String(index))
                                  .class(styles.preset),
                                value,
                              )
                                .disabled(
                                  disabled === true ||
                                    readOnly === true ||
                                    value.start > value.end ||
                                    (min !== undefined && value.start < min) ||
                                    (max !== undefined && value.end > max),
                                )
                                .children(label),
                            ),
                          ),
                      calendarView(
                        h,
                        calendar,
                        { ...calendarLabels, direction },
                        calendarStyles,
                        options.props.calendar,
                      ),
                    ),
                ),
            ),
          ),
          description === undefined
            ? undefined
            : h.p
                .class(styles.description)
                .attr('id', descId)
                .children(description),
          hidden(startName, value?.start),
          hidden(endName, value?.end),
        ),
  })
}
