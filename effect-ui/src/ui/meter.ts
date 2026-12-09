import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import {
  MeterBehavior,
  meterLevel,
  type MeterLevel,
  type MeterProps,
  type MeterThresholds,
} from '../behaviors/meter'
import { cn } from '../lib/cn'
import { definedProps } from '../lib/defined'

export type {
  MeterLevel,
  MeterState,
  MeterThresholds,
} from '../behaviors/meter'

const tailwind = {
  root: 'grid gap-1.5',
  caption: 'flex items-baseline justify-between gap-2 text-sm',
  label: 'min-w-0',
  values: 'flex shrink-0 items-baseline gap-2',
  value: 'text-muted-foreground tabular-nums',
  level:
    'text-xs font-medium text-muted-foreground data-[state=suboptimum]:text-foreground data-[state=even-less-good]:text-destructive',
  track: 'h-2 w-full overflow-hidden rounded-full bg-primary/20',
  indicator:
    'h-full rounded-full bg-primary transition-[width] data-[state=suboptimum]:bg-warning data-[state=even-less-good]:bg-destructive motion-reduce:transition-none',
}

export type MeterClasses = typeof tailwind

const defaultLevelLabels = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
} satisfies Readonly<Record<MeterLevel, string>>

/**
 * A measurement within a known range, such as storage or utilization, with
 * `role="meter"` and its values from Effect UI's kit Meter. Give it a
 * `label` or an `ariaLabel`. With `thresholds`, the indicator's color shows
 * how good the level is, and a level text such as "High" says the same
 * whenever the color is not the default one, so color is never the only
 * cue. The level text is also part of `aria-valuetext`.
 */
export const Meter = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    props,
    label,
    ariaLabel,
    showValue = false,
    thresholds,
    levelLabels,
    showLevel = false,
    id,
    key = id,
    direction,
    className,
  }: {
    readonly props: MeterProps
    readonly label?: View.Input<NoInfer<Msg>, R>
    readonly ariaLabel?: string
    readonly showValue?: boolean
    /** `low`, `high` and `optimum`, as on the native `<meter>`. */
    readonly thresholds?: MeterThresholds
    /** Texts for the levels. Defaults to Low, Medium and High. */
    readonly levelLabels?: Partial<Readonly<Record<MeterLevel, string>>>
    /** Shows the level text even while the level is the optimum. */
    readonly showLevel?: boolean
    readonly id?: string
    readonly key?: string
    readonly direction?: 'ltr' | 'rtl'
    readonly className?: string
  },
  styles: MeterClasses = tailwind,
) => {
  const rating =
    thresholds === undefined
      ? undefined
      : meterLevel({
          value: props.value,
          min: props.min,
          max: props.max,
          ...thresholds,
        })
  const levelText =
    rating === undefined || (rating.state === 'optimum' && !showLevel)
      ? undefined
      : (levelLabels?.[rating.level] ?? defaultLevelLabels[rating.level])
  // The level joins the value text the meter reports; the visible value
  // keeps the plain text and the level shows next to it.
  const reported =
    levelText === undefined
      ? props.valueText
      : `${props.valueText ?? `${Math.round(percentOf(props))}%`}, ${levelText}`
  return MeterBehavior(h, {
    key,
    props: { ...props, ...definedProps({ valueText: reported }) },
    view: meter => {
      const valueText = props.valueText ?? `${Math.round(meter.percentage)}%`
      const state = rating?.state
      return meter
        .root(
          h.div.class(cn(styles.root, className)).attrs({
            id,
            dir: direction,
            'aria-label': ariaLabel,
            'data-slot': 'meter',
            'data-level': rating?.level,
            'data-state': state,
          }),
        )
        .children(
          label === undefined && !showValue && levelText === undefined
            ? undefined
            : h.div.class(styles.caption).children(
                label === undefined
                  ? h.span
                  : meter.label(h.span.class(styles.label)).children(label),
                h.span.class(styles.values).children(
                  levelText === undefined
                    ? undefined
                    : h.span
                        .class(styles.level)
                        .attrs({
                          'aria-hidden': 'true',
                          'data-slot': 'meter-level',
                          'data-state': state,
                        })
                        .children(levelText),
                  showValue
                    ? meter
                        .value(h.span.class(styles.value))
                        .children(valueText)
                    : undefined,
                ),
              ),
          meter
            .track(h.div.class(styles.track).attr('data-slot', 'meter-track'))
            .children(
              meter.indicator(
                h.div.class(styles.indicator).attrs({
                  'data-slot': 'meter-indicator',
                  'data-state': state,
                }),
              ),
            ),
        )
    },
  })
}

const percentOf = ({ value, min = 0, max = 100 }: MeterProps) => {
  const range = max - min
  if (!Number.isFinite(value) || !(range > 0)) return 0
  return ((Math.min(max, Math.max(min, value)) - min) / range) * 100
}
