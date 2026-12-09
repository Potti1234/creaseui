import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import {
  BarChartBehavior,
  barChartLabelIndexes,
  barChartLayout,
  type BarChartBar,
  type BarChartParts,
} from '../behaviors/bar-chart'
import { cn } from '../lib/cn'
import { definedProps } from '../lib/defined'

export const barChartClasses = {
  root: 'grid w-full gap-2',
  scale: 'text-xs text-muted-foreground tabular-nums',
  plot: 'relative aspect-[2/1] w-full',
  compactPlot: 'relative aspect-[6/1] w-full',
  list: 'absolute inset-0 block size-full overflow-visible outline-none',
  bar: 'outline-none',
  hit: 'fill-transparent stroke-transparent data-active:fill-muted data-focus-ring:stroke-ring motion-safe:transition-[fill] motion-safe:duration-150',
  rect: 'pointer-events-none',
  axis: 'flex text-xs text-muted-foreground',
  compactAxis: 'flex text-[10px] text-muted-foreground',
  axisLabel: 'min-w-0 flex-1 truncate text-center',
  tooltip:
    'absolute z-10 grid w-max max-w-48 min-w-24 gap-1 rounded-lg border bg-background px-2.5 py-1.5 text-xs text-foreground shadow-xl motion-safe:transition-[left,right,bottom] motion-safe:duration-150',
  tooltipLabel: 'font-medium',
  tooltipRow: 'flex items-center gap-2',
  tooltipMarker: 'size-2 shrink-0 rounded-[2px]',
  tooltipValue: 'ms-auto font-mono font-medium tabular-nums text-foreground',
  empty:
    'flex aspect-[2/1] w-full items-center justify-center text-sm text-muted-foreground',
  alternative: '',
  hiddenAlternative: 'sr-only',
  tableContainer: 'relative w-full overflow-x-auto',
  table: 'w-full caption-bottom border-collapse text-sm',
  tableCaption: 'mt-4 text-sm text-muted-foreground',
  tableRow: 'border-b last:border-0',
  tableHead:
    'h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground',
  tableValueHead:
    'h-10 px-2 text-end align-middle font-medium whitespace-nowrap text-foreground',
  tableCell: 'p-2 text-start align-middle font-normal',
  tableValue: 'p-2 text-end align-middle whitespace-nowrap tabular-nums',
}
export type BarChartClasses = typeof barChartClasses

export type BarChartDatum = Readonly<{
  /** Short label under the bar. */
  label: string
  value: number
  /** Full name for the tooltip, the bar's accessible name and the table.
   *  Defaults to `label`. */
  name?: string
  /** The value as text. Defaults to `formatValue(value)`. */
  valueText?: string
}>

type Styled = { readonly className?: string }

export type BarChartProps<Msg = never, R = never> = Styled & {
  readonly data: readonly BarChartDatum[]
  /** Names the list of bars. */
  readonly ariaLabel?: string
  readonly showXAxisLabels?: boolean
  readonly isCompact?: boolean
  /** Key and id base of an interactive chart. Give each chart in one
   *  parent its own. */
  readonly id?: string
  /** Formats values for the bars' names, the tooltip and the table. */
  readonly formatValue?: (value: number) => string
  /** Upper end of the scale. Defaults to the largest value. */
  readonly max?: number
  /** Shows the upper end of the scale above the plot. */
  readonly showScale?: boolean
  /** The most axis labels to draw; the others are left out evenly. */
  readonly maxXAxisLabels?: number
  /** CSS color of the bars. */
  readonly color?: string
  /** CSS height of the plot. Defaults to an aspect ratio. */
  readonly height?: string
  /** Focusable bars with a tooltip on hover and focus. The arrow keys,
   *  Home and End move between the bars and Escape hides the tooltip. */
  readonly interactive?: boolean
  readonly direction?: 'ltr' | 'rtl'
  /** The same data in another form, such as `BarChartTable`. It is
   *  visually hidden while the chart shows. */
  readonly accessibleAlternative?: View.Input<Msg, R>
  /** `alternative` shows the accessible alternative in place of the chart. */
  readonly display?: 'chart' | 'alternative'
  /** Shown in place of the chart when `data` is empty. */
  readonly emptyText?: string
}

const defaultFormat = (value: number) => String(value)

const nameOf = (datum: BarChartDatum) => datum.name ?? datum.label

const valueTextOf = (datum: BarChartDatum, format: (value: number) => string) =>
  datum.valueText ?? format(datum.value)

const PLOT_WIDTH = 100
const PLOT_HEIGHT = 100

const round = (value: number) => String(Number(value.toFixed(3)))
const percent = (value: number) => `${round(value)}%`

/** Where the tooltip sits: centered over its bar, or flush with the plot's
 *  edge for the outer bars so it is not cut off. */
const tooltipPosition = (bar: BarChartBar, count: number): Html.Style => {
  const bottom = `calc(${percent(bar.topPercent)} + 0.5rem)`
  const share = 100 / Math.max(1, count)
  if (count > 2 && bar.slot === 0) return { left: '0%', bottom }
  if (count > 2 && bar.slot === count - 1) return { right: '0%', bottom }
  return share < 100
    ? {
        left: percent(bar.centerPercent),
        bottom,
        transform: 'translateX(-50%)',
      }
    : { left: '0%', bottom }
}

/** The data as a two-column table, for `accessibleAlternative`. */
export const BarChartTable = <Msg>(
  h: Html.H<Msg>,
  {
    data,
    labelHeader,
    valueHeader,
    caption,
    ariaLabel,
    formatValue = defaultFormat,
    className,
  }: Styled & {
    readonly data: readonly BarChartDatum[]
    readonly labelHeader: string
    readonly valueHeader: string
    /** A visible caption, which also names the table. */
    readonly caption?: string
    /** Names the table when it has no caption. */
    readonly ariaLabel?: string
    readonly formatValue?: (value: number) => string
  },
  styles: BarChartClasses = barChartClasses,
) =>
  h.div
    .class(cn(styles.tableContainer, className))
    .attr('data-slot', 'bar-chart-table-container')
    .children(
      h.table
        .class(styles.table)
        .attrs({ 'data-slot': 'bar-chart-table', 'aria-label': ariaLabel })
        .children(
          caption === undefined
            ? undefined
            : h.caption.class(styles.tableCaption).children(caption),
          h.thead.children(
            h.tr
              .class(styles.tableRow)
              .children(
                h.th
                  .class(styles.tableHead)
                  .attr('scope', 'col')
                  .children(labelHeader),
                h.th
                  .class(styles.tableValueHead)
                  .attr('scope', 'col')
                  .children(valueHeader),
              ),
          ),
          h.tbody.children(
            data.map((datum, index) =>
              h.tr
                .key(String(index))
                .class(styles.tableRow)
                .children(
                  h.th
                    .class(styles.tableCell)
                    .attr('scope', 'row')
                    .children(nameOf(datum)),
                  h.td
                    .class(styles.tableValue)
                    .children(valueTextOf(datum, formatValue)),
                ),
            ),
          ),
        ),
    )

/**
 * A single-series bar chart drawn as SVG. The bars form a list named by
 * `ariaLabel`, each bar a list item named with its name and value, so a
 * screen reader can read the values without the tooltip. Set `interactive`
 * for focusable bars with a tooltip on hover and focus.
 */
export const BarChart = <Msg, R = never>(
  h: Html.H<Msg>,
  props: BarChartProps<NoInfer<Msg>, R>,
  styles: BarChartClasses = barChartClasses,
) => {
  const {
    data,
    className,
    ariaLabel = 'Bar chart',
    showXAxisLabels = true,
    isCompact = false,
    id,
    formatValue = defaultFormat,
    max,
    showScale = false,
    maxXAxisLabels = isCompact ? 8 : 12,
    color = 'var(--chart-2)',
    height,
    interactive = false,
    direction,
    accessibleAlternative,
    display = 'chart',
    emptyText = 'No chart data available.',
  } = props
  const rtl = direction === 'rtl'
  const layout = barChartLayout(
    data.map(datum => datum.value),
    {
      width: PLOT_WIDTH,
      height: PLOT_HEIGHT,
      max,
      maxBarWidth: isCompact ? 5 : 10,
      minBarHeight: 1.5,
      rtl,
    },
  )
  const labels = barChartLabelIndexes(data.length, maxXAxisLabels)
  const slotsInOrder = rtl ? [...layout.bars].reverse() : layout.bars

  const alternative =
    accessibleAlternative === undefined
      ? undefined
      : h.div
          .class(
            display === 'alternative'
              ? styles.alternative
              : styles.hiddenAlternative,
          )
          .attr('data-slot', 'bar-chart-accessible-alternative')
          .children(accessibleAlternative)

  const bars = (chart: BarChartParts | undefined) =>
    layout.bars.map(bar => {
      const datum = data[bar.index]
      if (datum === undefined) return undefined
      const label = `${nameOf(datum)}: ${valueTextOf(datum, formatValue)}`
      const active = chart?.active === bar.index ? '' : undefined
      const focusRing = chart?.focusRing === bar.index ? '' : undefined
      const group = h.g
        .key(String(bar.index))
        .class(styles.bar)
        .attrs({ 'aria-label': label, 'data-slot': 'bar-chart-bar' })
      return (
        chart === undefined
          ? group.attr('role', 'listitem')
          : chart.bar(group, bar.index)
      ).children(
        h.rect
          .class(styles.hit)
          .attrs({
            x: round(bar.slotX),
            y: '0',
            width: round(bar.slotWidth),
            height: String(PLOT_HEIGHT),
            'aria-hidden': 'true',
            'stroke-width': '2',
            'vector-effect': 'non-scaling-stroke',
            'data-active': active,
            'data-focus-ring': focusRing,
          })
          .children(
            // A native tooltip where the chart draws none of its own.
            chart === undefined ? h.el('title').children(label) : undefined,
          ),
        h.rect.class(styles.rect).attrs({
          x: round(bar.x),
          y: round(bar.y),
          width: round(bar.width),
          height: round(bar.height),
          rx: '1',
          fill: color,
          'aria-hidden': 'true',
          'data-active': active,
        }),
      )
    })

  const tooltip = (chart: BarChartParts | undefined) => {
    const bar =
      chart?.active === null || chart === undefined
        ? undefined
        : layout.bars[chart.active]
    const datum = bar === undefined ? undefined : data[bar.index]
    return bar === undefined || datum === undefined
      ? undefined
      : h.div
          .class(styles.tooltip)
          .attrs({ 'data-slot': 'bar-chart-tooltip', 'aria-hidden': 'true' })
          .style(tooltipPosition(bar, data.length))
          .children(
            h.div.class(styles.tooltipLabel).children(nameOf(datum)),
            h.div
              .class(styles.tooltipRow)
              .children(
                h.span
                  .class(styles.tooltipMarker)
                  .style({ backgroundColor: color }),
                h.span
                  .class(styles.tooltipValue)
                  .children(valueTextOf(datum, formatValue)),
              ),
          )
  }

  const chartView = (chart: BarChartParts | undefined) => {
    const plot = h.div
      .class(isCompact ? styles.compactPlot : styles.plot)
      .attrs({ 'data-slot': 'bar-chart-plot', dir: 'ltr' })
      .style(height === undefined ? {} : { height, aspectRatio: 'auto' })
    const list = h.svg.class(styles.list).attrs({
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: `0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`,
      preserveAspectRatio: 'none',
      'aria-label': ariaLabel,
      'data-slot': 'bar-chart-list',
    })
    return [
      showScale
        ? h.div
            .class(styles.scale)
            .attrs({ 'aria-hidden': 'true', 'data-slot': 'bar-chart-scale' })
            .children(formatValue(layout.max))
        : undefined,
      (chart === undefined ? plot : chart.plot(plot)).children(
        (chart === undefined
          ? list.attr('role', 'list')
          : chart.list(list)
        ).children(
          h.line.attrs({
            x1: '0',
            x2: String(PLOT_WIDTH),
            y1: String(PLOT_HEIGHT),
            y2: String(PLOT_HEIGHT),
            stroke: 'var(--border)',
            'stroke-width': '1',
            'vector-effect': 'non-scaling-stroke',
            'aria-hidden': 'true',
          }),
          bars(chart),
        ),
        tooltip(chart),
      ),
      showXAxisLabels
        ? h.div
            .class(isCompact ? styles.compactAxis : styles.axis)
            .attrs({
              'aria-hidden': 'true',
              'data-slot': 'bar-chart-axis',
              dir: 'ltr',
            })
            .children(
              slotsInOrder.map(bar =>
                h.span
                  .key(String(bar.index))
                  .class(styles.axisLabel)
                  .attr('dir', 'auto')
                  .children(
                    labels.has(bar.index) ? (data[bar.index]?.label ?? '') : '',
                  ),
              ),
            )
        : undefined,
    ]
  }

  const root = h.div.class(cn(styles.root, className)).attrs({
    id,
    dir: direction,
    'data-slot': 'bar-chart',
  })

  if (data.length === 0)
    return root.children(
      display === 'alternative' && alternative !== undefined
        ? undefined
        : h.p
            .class(styles.empty)
            .attr('data-slot', 'bar-chart-empty')
            .children(emptyText),
      alternative,
    )
  if (display === 'alternative' && alternative !== undefined)
    return root.children(alternative)
  return interactive
    ? BarChartBehavior(h, {
        key: id,
        props: { count: data.length, ...definedProps({ direction }) },
        view: chart => root.children(chartView(chart), alternative),
      })
    : root.children(chartView(undefined), alternative)
}
