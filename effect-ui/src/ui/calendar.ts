import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'
import { DateTime } from 'effect'

import {
  CalendarBehavior,
  gregorianLocale,
  RangeCalendarBehavior,
} from '../behaviors/calendar'
import { cn } from '../lib/cn'

type CalendarOptions<Msg> = Parameters<typeof CalendarBehavior<Msg>>[1]
type RangeOptions<Msg> = Parameters<typeof RangeCalendarBehavior<Msg>>[1]
type CalendarParts = Parameters<CalendarOptions<never>['view']>[0]
type RangeParts = Parameters<RangeOptions<never>['view']>[0]

export type CalendarLabels = Pick<
  VisualOptions,
  | 'weekNumberLabel'
  | 'weekNumberHeader'
  | 'previousMonthLabel'
  | 'nextMonthLabel'
  | 'previousYearsPageLabel'
  | 'nextYearsPageLabel'
  | 'daysHeadingButtonLabel'
  | 'monthsHeadingButtonLabel'
  | 'monthGridLabel'
  | 'yearGridLabel'
  | 'backToDaysLabel'
>

type VisualOptions = {
  readonly className?: string
  readonly direction?: 'ltr' | 'rtl' | undefined
  readonly captionLayout?: 'label' | 'dropdown' | undefined
  readonly weekNumbers?: boolean
  /**
   * Edge length of the day, weekday and navigation cells as a CSS length such
   * as `'2.5rem'`. Sets `--cell-size` on the root; when omitted the root class
   * keeps the default `--spacing(8)` (2rem).
   */
  readonly cellSize?: string | undefined
  /** Accessible name of the week-number column. */
  readonly weekNumberLabel?: string
  /** Visible heading of the week-number column; `Wk` by default. */
  readonly weekNumberHeader?: string
  readonly previousMonthLabel?: string
  readonly nextMonthLabel?: string
  readonly previousYearsPageLabel?: string
  readonly nextYearsPageLabel?: string
  readonly daysHeadingButtonLabel?: string
  readonly monthsHeadingButtonLabel?: string
  /** Accessible name of the month grid; `Choose a month` by default. */
  readonly monthGridLabel?: string
  /** Accessible name of the year grid; `Choose a year` by default. */
  readonly yearGridLabel?: string
  /** Text of the button that leaves the month or year grid; `Back to calendar` by default. */
  readonly backToDaysLabel?: string
  /**
   * Applied to the day in the Tab order: the selected day, else today, else
   * the first day that can be picked. Pass a popup's `initialFocus` part so
   * the calendar opens with focus on that day, as in the WAI-ARIA date
   * picker dialog.
   */
  readonly tabStopDay?:
    | (<B extends View.PartTarget<'button'>>(day: B) => ReturnType<B['attr']>)
    | undefined
}

export const calendarClasses = {
  root: 'w-fit rounded-lg border bg-background p-3 text-foreground [--cell-size:--spacing(8)]',
  header: 'mb-4 flex items-center justify-between gap-2',
  navigation:
    'grid size-(--cell-size) place-items-center rounded-md border-0 bg-transparent text-sm hover:bg-accent focus-visible:outline-2 disabled:opacity-50',
  month: 'text-sm font-medium',
  monthPicker:
    'mt-1 mb-2 rounded-md border border-input bg-background px-2 py-1 text-sm',
  table: 'border-collapse',
  weekday:
    'h-(--cell-size) w-(--cell-size) px-0 text-[0.8rem] font-normal text-muted-foreground',
  cell: 'p-0 pb-2 text-center',
  day: 'size-(--cell-size) rounded-md data-today:bg-accent data-today:text-accent-foreground text-sm tabular-nums hover:bg-muted focus-visible:outline-2 data-outside-month:text-muted-foreground data-disabled:opacity-50 data-unavailable:opacity-50 data-selected:not-data-range-day:bg-primary data-selected:not-data-range-day:text-primary-foreground data-selected:not-data-range-day:hover:bg-primary/80 data-in-range:not-data-range-start:not-data-range-end:rounded-none data-in-range:not-data-range-start:not-data-range-end:bg-accent data-in-range:not-data-range-start:not-data-range-end:text-accent-foreground data-range-start:bg-primary data-range-start:text-primary-foreground data-range-end:bg-primary data-range-end:text-primary-foreground',
}

const visualWeek = (dates: readonly DateTime.Utc[]) => {
  const thursday =
    dates[0] === undefined ? new Date(0) : DateTime.toDateUtc(dates[0])
  thursday.setUTCDate(
    thursday.getUTCDate() + ((4 + 7 - thursday.getUTCDay()) % 7),
  )
  const first = new Date(thursday.getTime())
  first.setUTCMonth(0, 1)
  return Math.ceil(
    ((thursday.getTime() - first.getTime()) / 86_400_000 + 1) / 7,
  )
}

const captionStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  backgroundColor: 'transparent',
  color: 'inherit',
  border: '0',
  borderRadius: 'calc(var(--radius) - 2px)',
  fontFamily: 'inherit',
  minHeight: '2rem',
  paddingInline: '0.375rem',
  cursor: 'pointer',
} satisfies Html.Style

const row = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '0.25rem',
} satisfies Html.Style

export const calendarView = <Msg>(
  h: Html.H<Msg>,
  calendar: CalendarParts | RangeParts,
  {
    className,
    direction,
    captionLayout,
    weekNumbers,
    cellSize,
    weekNumberLabel = 'Week number',
    weekNumberHeader = 'Wk',
    previousMonthLabel,
    nextMonthLabel,
    previousYearsPageLabel,
    nextYearsPageLabel,
    daysHeadingButtonLabel,
    monthsHeadingButtonLabel,
    monthGridLabel = 'Choose a month',
    yearGridLabel = 'Choose a year',
    backToDaysLabel = 'Back to calendar',
    tabStopDay,
  }: VisualOptions,
  styles: typeof calendarClasses,
  {
    disabled,
    locale: requestedLocale,
  }: Pick<CalendarOptions<Msg>['props'], 'disabled' | 'locale'>,
) => {
  const locale = gregorianLocale(requestedLocale)
  const rtl = direction === 'rtl'
  // The range markers describe what is shown. Selection stays committed until the second pick.
  const rangeDay = 'anchor' in calendar ? '' : undefined
  const captionChevron = h.svg
    .attrs({
      viewBox: '0 0 16 16',
      width: '14',
      height: '14',
      fill: 'none',
      stroke: 'var(--muted-foreground, currentColor)',
      'stroke-width': '1.5',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
    })
    .children(h.path.attr('d', 'm4 6 4 4 4-4'))
  const rootElement = h.div.class(cn(styles.root, className)).attrs({
    'data-slot': 'calendar',
    dir: direction,
    'data-calendar-mode': calendar.navigation.mode,
  })
  const root = calendar.root(
    cellSize === undefined
      ? rootElement
      : rootElement.style({ '--cell-size': cellSize }),
  )
  const navigation = calendar.navigation
  const earlier = rtl ? '›' : '‹'
  const later = rtl ? '‹' : '›'
  if (navigation.mode !== 'days') {
    const months = navigation.mode === 'months'
    const yearNumber = new Intl.NumberFormat(locale, { useGrouping: false })
    const shortMonth = new Intl.DateTimeFormat(locale, {
      timeZone: 'UTC',
      month: 'short',
    })
    const longMonth = new Intl.DateTimeFormat(locale, {
      timeZone: 'UTC',
      month: 'long',
      year: 'numeric',
    })
    const cells = months
      ? navigation.months.map(({ date, selected, unavailable, today }) => {
          const value = new Date(date + 'T00:00:00Z')
          return {
            key: date,
            label: shortMonth.format(value),
            name: longMonth.format(value),
            selected,
            unavailable,
            today,
            message: navigation.pickMonth(date),
          }
        })
      : navigation.years.map(({ year, selected, unavailable, today }) => ({
          key: String(year),
          label: yearNumber.format(year),
          name: yearNumber.format(year),
          selected,
          unavailable,
          today,
          message: navigation.pickYear(year),
        }))
    const selectedIndex = cells.findIndex(
      cell => cell.selected && !cell.unavailable,
    )
    const first =
      selectedIndex < 0
        ? cells.findIndex(cell => !cell.unavailable)
        : selectedIndex
    const label = months ? monthGridLabel : yearGridLabel
    return root.children(
      h.div.class(styles.header).children(
        months
          ? undefined
          : navigation
              .button(
                h.button
                  .class(styles.navigation)
                  .attr(
                    'aria-label',
                    previousYearsPageLabel ?? 'Previous years',
                  )
                  .disabled(!navigation.canPreviousPage),
                navigation.page(navigation.year - 12),
              )
              .children(earlier),
        h.h2.class(styles.month).children(
          months
            ? navigation
                .button(
                  h.button
                    .class(styles.month)
                    .style(captionStyle)
                    .attrs({
                      'aria-label':
                        monthsHeadingButtonLabel ??
                        `Choose year, ${yearNumber.format(navigation.year)}`,
                      'aria-haspopup': 'grid',
                    }),
                  navigation.show('years'),
                )
                .children(yearNumber.format(navigation.year), captionChevron)
            : `${yearNumber.format(navigation.firstYear)}–${yearNumber.format(navigation.lastYear)}`,
        ),
        months
          ? undefined
          : navigation
              .button(
                h.button
                  .class(styles.navigation)
                  .attr('aria-label', nextYearsPageLabel ?? 'Next years')
                  .disabled(!navigation.canNextPage),
                navigation.page(navigation.year + 12),
              )
              .children(later),
      ),
      navigation
        .grid(
          h.div
            .key(
              months
                ? `months-${navigation.year}`
                : `years-${navigation.firstYear}`,
            )
            .attrs({
              role: 'grid',
              'aria-label': label,
              'data-slot': months
                ? 'calendar-month-grid'
                : 'calendar-year-grid',
            })
            .style({
              minWidth: '15.75rem',
              display: 'grid',
              rowGap: '0.25rem',
            }),
        )
        .children(
          Array.from({ length: Math.ceil(cells.length / 3) }, (_, index) =>
            h.div
              .key(String(index))
              .attr('role', 'row')
              .style(row)
              .children(
                cells.slice(index * 3, index * 3 + 3).map((cell, column) =>
                  navigation
                    .button(
                      h.button
                        .key(cell.key)
                        .class(styles.day)
                        .attrs({
                          role: 'gridcell',
                          'data-calendar-choice': '',
                          'aria-label': cell.name,
                          'aria-selected': cell.selected ? 'true' : 'false',
                          'aria-current': cell.today ? 'date' : undefined,
                          'data-selected': cell.selected ? '' : undefined,
                          'data-disabled': cell.unavailable ? '' : undefined,
                          tabindex: index * 3 + column === first ? '0' : '-1',
                        })
                        .disabled(cell.unavailable)
                        .style({ width: '100%' }),
                      cell.message,
                    )
                    .children(cell.label),
                ),
              ),
          ),
        ),
      navigation
        .button(
          h.button.class(styles.month).style(captionStyle),
          navigation.show('days'),
        )
        .children(backToDaysLabel),
    )
  }
  const [month] = calendar.months
  return root.children(
    h.div.class(styles.header).children(
      calendar
        .previous(
          h.button
            .class(styles.navigation)
            .attr('aria-label', previousMonthLabel ?? 'Previous month'),
        )
        .children(earlier),
      month.heading(h.h2.class(styles.month)).children(
        captionLayout === 'label' || disabled
          ? month.title
          : navigation
              .caption(
                h.button.class(styles.month).style(captionStyle).attrs({
                  'aria-haspopup': 'grid',
                  'aria-label': daysHeadingButtonLabel,
                  'data-slot': 'calendar-caption-trigger',
                }),
              )
              .children(month.title, captionChevron),
      ),
      calendar
        .next(
          h.button
            .class(styles.navigation)
            .attr('aria-label', nextMonthLabel ?? 'Next month'),
        )
        .children(later),
    ),
    month.grid(h.table.class(styles.table)).children(
      h.thead.children(
        h.tr.children(
          weekNumbers
            ? h.th
                .class(styles.weekday)
                .attrs({ scope: 'col', 'aria-label': weekNumberLabel })
                .children(weekNumberHeader)
            : undefined,
          calendar.weekdays.map(({ short }, index) =>
            calendar
              .weekday({
                element: h.th.key(String(index)).class(styles.weekday),
                index,
              })
              .children(short),
          ),
        ),
      ),
      h.tbody.children(
        (() => {
          // Six rows keep the grid height stable while paging months.
          const weeks = [...month.weeks]
          while (weeks.length < 6) {
            const last = weeks.at(-1)?.at(-1)
            if (last === undefined) break
            const time = DateTime.toDateUtc(last).getTime()
            weeks.push(
              Array.from({ length: 7 }, (_, index) =>
                DateTime.makeUnsafe(
                  new Date(time + (index + 1) * 86_400_000).toISOString(),
                ),
              ),
            )
          }
          return weeks
        })().map(week =>
          h.tr.key(String(week[0]?.epochMilliseconds)).children(
            weekNumbers
              ? h.th
                  .class(styles.weekday)
                  .attr('scope', 'row')
                  .children(String(visualWeek(week)))
              : undefined,
            week.map(date => {
              const iso = DateTime.formatIsoDateUtc(date)
              const day = month.day({
                date,
                unavailable: calendar.unavailable(date),
                element: h.button
                  .key(iso)
                  .class(styles.day)
                  .attr('data-range-day', rangeDay),
              })
              return month
                .cell({ date, element: h.td.key(iso).class(styles.cell) })
                .children(
                  (tabStopDay !== undefined &&
                  day.elementAttrs['tabindex'] === '0'
                    ? tabStopDay(day)
                    : day
                  ).children(String(DateTime.toPartsUtc(date).day)),
                )
            }),
          ),
        ),
      ),
    ),
  )
}

export const Calendar = <Msg>(
  h: Html.H<Msg>,
  options: Omit<CalendarOptions<Msg>, 'view' | 'fallback'> & VisualOptions,
  styles: typeof calendarClasses = calendarClasses,
) =>
  CalendarBehavior(h, {
    ...options,
    view: calendar => calendarView(h, calendar, options, styles, options.props),
  })

export const RangeCalendar = <Msg>(
  h: Html.H<Msg>,
  options: Omit<RangeOptions<Msg>, 'view' | 'fallback'> & VisualOptions,
  styles: typeof calendarClasses = calendarClasses,
) =>
  RangeCalendarBehavior(h, {
    ...options,
    view: calendar => calendarView(h, calendar, options, styles, options.props),
  })
