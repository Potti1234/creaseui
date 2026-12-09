export { Meter as MeterBehavior } from 'effect/ui/kit'
export type { MeterProps } from 'effect/ui/kit'

/** The part of the range a value falls in, split at `low` and `high`. */
export type MeterLevel = 'low' | 'medium' | 'high'

/** How good the value's level is, measured against `optimum`, as the
 *  native `<meter>` element rates it. */
export type MeterState = 'optimum' | 'suboptimum' | 'even-less-good'

export type MeterThresholds = Readonly<{
  /** The upper end of the low part of the range. */
  low?: number | undefined
  /** The lower end of the high part of the range. */
  high?: number | undefined
  /** The best value. The part of the range it falls in is the optimum. */
  optimum?: number | undefined
}>

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const finiteOr = (value: number | undefined, fallback: number) =>
  value !== undefined && Number.isFinite(value) ? value : fallback

/**
 * Rates `value` with the thresholds the way HTML rates a `<meter>`: `low`
 * and `high` split the range into three levels, and the level `optimum` is
 * in is the best. A level next to it is `suboptimum`; the far one is
 * `even-less-good`. Without `optimum` the middle of the range is best.
 */
export const meterLevel = ({
  value,
  min = 0,
  max = 100,
  low,
  high,
  optimum,
}: MeterThresholds &
  Readonly<{
    value: number
    min?: number | undefined
    max?: number | undefined
  }>): Readonly<{ level: MeterLevel; state: MeterState }> => {
  const bottom = finiteOr(min, 0)
  const top = Math.max(bottom, finiteOr(max, 100))
  const current = clamp(finiteOr(value, bottom), bottom, top)
  const lowEnd = clamp(finiteOr(low, bottom), bottom, top)
  const highStart = clamp(finiteOr(high, top), lowEnd, top)
  const best = clamp(finiteOr(optimum, (bottom + top) / 2), bottom, top)
  const level: MeterLevel =
    current < lowEnd ? 'low' : current > highStart ? 'high' : 'medium'
  const bestLevel: MeterLevel =
    best < lowEnd ? 'low' : best > highStart ? 'high' : 'medium'
  const distance = Math.abs(
    ['low', 'medium', 'high'].indexOf(level) -
      ['low', 'medium', 'high'].indexOf(bestLevel),
  )
  return {
    level,
    state:
      distance === 0
        ? 'optimum'
        : distance === 1
          ? 'suboptimum'
          : 'even-less-good',
  }
}
