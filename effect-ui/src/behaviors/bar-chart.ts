import { Command, UiSchema } from 'effect/ui'
import { Html, HtmlCommand } from 'effect/ui/html'
import { Schema } from 'effect'

/* A headless bar chart: the geometry of the bars and, for an interactive
   chart, which bar shows its tooltip. The bars form a list, each bar a
   list item named with its label and value. An interactive chart gives the
   list one tab stop: the arrow keys, Home and End move between the bars,
   Escape hides the tooltip. Hovering a bar shows its tooltip too. */

export const finiteValue = (value: number): number =>
  Number.isFinite(value) ? value : 0

export type BarChartLayoutOptions = Readonly<{
  /** Width of the plot in viewBox units. */
  width: number
  /** Height of the plot in viewBox units. */
  height: number
  /** Upper end of the scale. Defaults to the largest value. */
  max?: number | undefined
  /** Share of a slot the bar fills, 0 to 1. */
  barRatio?: number | undefined
  /** Widest bar in viewBox units. */
  maxBarWidth?: number | undefined
  /** Smallest drawn height of a value above zero, in viewBox units. */
  minBarHeight?: number | undefined
  /** Mirrors the bars: the first value is drawn on the right. */
  rtl?: boolean | undefined
}>

export type BarChartBar = Readonly<{
  index: number
  value: number
  /** Position from the left edge, 0 for the first slot drawn. */
  slot: number
  slotX: number
  slotWidth: number
  x: number
  width: number
  y: number
  height: number
  /** The bar's center and top as percentages of the plot. */
  centerPercent: number
  topPercent: number
}>

export type BarChartLayout = Readonly<{
  max: number
  bars: readonly BarChartBar[]
}>

/** Places the bars on a zero-based scale. Negative and non-finite values
 *  draw as zero; a value above zero stays visible however small it is. */
export const barChartLayout = (
  values: readonly number[],
  options: BarChartLayoutOptions,
): BarChartLayout => {
  const { width, height } = options
  const largest = values.reduce(
    (max, value) => Math.max(max, finiteValue(value)),
    0,
  )
  const max = Math.max(largest, finiteValue(options.max ?? 0))
  const slotWidth = width / Math.max(1, values.length)
  const barWidth = Math.max(
    0.5,
    Math.min(
      options.maxBarWidth ?? width / 10,
      slotWidth * (options.barRatio ?? 0.64),
    ),
  )
  const minBarHeight = options.minBarHeight ?? height / 100
  return {
    max,
    bars: values.map((raw, index) => {
      const value = Math.max(0, finiteValue(raw))
      const scaled = max === 0 ? 0 : (value / max) * height
      const barHeight =
        value > 0 ? Math.min(height, Math.max(minBarHeight, scaled)) : 0
      const slot = options.rtl ? values.length - 1 - index : index
      const slotX = slot * slotWidth
      return {
        index,
        value,
        slot,
        slotX,
        slotWidth,
        x: slotX + (slotWidth - barWidth) / 2,
        width: barWidth,
        y: height - barHeight,
        height: barHeight,
        centerPercent: ((slot + 0.5) / Math.max(1, values.length)) * 100,
        topPercent: (barHeight / height) * 100,
      }
    }),
  }
}

/** Which axis labels to draw so that at most `maxLabels` show: every n-th
 *  one from the first, and the last. A stepped label too close to the last
 *  one is left out. */
export const barChartLabelIndexes = (
  count: number,
  maxLabels: number,
): ReadonlySet<number> => {
  if (count <= 0) return new Set()
  const limit = Math.max(1, Math.floor(maxLabels))
  if (count <= limit)
    return new Set(Array.from({ length: count }, (_, index) => index))
  if (limit === 1) return new Set([0])
  const step = Math.ceil((count - 1) / (limit - 1))
  const last = count - 1
  return new Set(
    Array.from({ length: count }, (_, index) => index).filter(
      index =>
        index === last || (index % step === 0 && last - index >= step / 2),
    ),
  )
}

const BarRef = Html.ref('CreaseBarChartBar', 'g')

const Message = UiSchema.TaggedEnum({
  Hovered: { index: Schema.Number },
  Unhovered: {},
  Focused: { index: Schema.Number, visible: Schema.Boolean },
  FocusLeft: {},
  Moved: { index: Schema.Number },
  Dismissed: {},
})

const Model = Schema.Struct({
  /** The bar whose tooltip shows, if any. */
  active: Schema.NullOr(Schema.Number),
  /** The bar that holds the list's tab stop. */
  focused: Schema.Number,
  hasFocus: Schema.Boolean,
  /** Whether the browser would show a focus ring for the focused bar. */
  focusVisible: Schema.Boolean,
})

const clampIndex = (index: number, count: number) =>
  Math.min(Math.max(0, count - 1), Math.max(0, Math.trunc(index)))

export const BarChartBehavior = Html.component({
  name: 'CreaseBarChart',
  props: Schema.Struct({
    count: Schema.Number,
    direction: Schema.optional(Schema.Literals(['ltr', 'rtl'])),
  }),
  model: Model,
  message: Message,
}).make({
  init: () => ({
    active: null,
    focused: 0,
    hasFocus: false,
    focusVisible: false,
  }),
  update: {
    Hovered: ($, { index }) =>
      $.model.active === index ? $.model : $.evolve({ active: index }),
    Unhovered: $ => {
      const active = $.model.hasFocus ? $.model.focused : null
      return $.model.active === active ? $.model : $.evolve({ active })
    },
    Focused: ($, { index, visible }) =>
      $.evolve({
        focused: index,
        active: index,
        hasFocus: true,
        focusVisible: visible,
      }),
    FocusLeft: $ =>
      $.evolve({ active: null, hasFocus: false, focusVisible: false }),
    Moved: ($, { index }) =>
      $.evolve({ focused: index, active: index }).run(
        HtmlCommand.Focus.make({ ref: BarRef.at(String(index)) }).pipe(
          Command.asNoop,
        ),
      ),
    Dismissed: $ =>
      $.model.active === null ? $.model : $.evolve({ active: null }),
  },
  parts: (p, model) => {
    const count = Math.max(0, Math.trunc(p.props.count))
    const focused = clampIndex(model.focused, count)
    const active =
      model.active !== null && model.active < count ? model.active : null
    const rtl = p.props.direction === 'rtl'
    const keys = ({ key, alt, ctrl, meta, composing }: Html.KeyPayload) => {
      if (count === 0 || alt || ctrl || meta || composing) return undefined
      const next = (step: number) =>
        Message.Moved({ index: clampIndex(focused + step, count) })
      if (key === 'Escape')
        return active === null ? undefined : Message.Dismissed()
      if (key === 'ArrowRight') return next(rtl ? -1 : 1)
      if (key === 'ArrowLeft') return next(rtl ? 1 : -1)
      if (key === 'ArrowDown') return next(1)
      if (key === 'ArrowUp') return next(-1)
      if (key === 'Home') return Message.Moved({ index: 0 })
      if (key === 'End') return Message.Moved({ index: count - 1 })
      return undefined
    }
    return {
      /** The bar whose tooltip shows, or `null`. */
      active,
      /** The bar that holds the tab stop. */
      focused,
      /** The bar that shows a focus ring, or `null`. */
      focusRing: model.hasFocus && model.focusVisible ? focused : null,
      /** The area that keeps a tooltip open while the pointer is over it. */
      plot: p.part('div', element =>
        element.on('pointerleave', Message.Unhovered()),
      ),
      /** The list of bars: it moves focus between them. */
      list: p.part('svg', element =>
        element
          .attr('role', 'list')
          .on('keydown', keys, { preventDefault: true })
          .on('focusout', ({ within }) =>
            within ? undefined : Message.FocusLeft(),
          ),
      ),
      /** One bar, named by the view with its label and value. */
      bar: p.part('g', (element, index: number) =>
        element
          .ref(BarRef.at(String(index)))
          .attrs({
            role: 'listitem',
            tabindex: index === focused ? '0' : '-1',
            'data-active': index === active ? '' : undefined,
          })
          .on('focus', ({ focusVisible }) =>
            Message.Focused({ index, visible: focusVisible }),
          )
          .on('pointerenter', Message.Hovered({ index })),
      ),
    }
  },
})

/** The parts `BarChartBehavior` passes to its `view`. */
export type BarChartParts = Parameters<
  Parameters<typeof BarChartBehavior>[1]['view']
>[0]
