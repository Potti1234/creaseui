import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { cn } from '../lib/cn'

export type StatDelta = {
  readonly direction: 'up' | 'down' | 'flat'
  readonly sentiment?: 'positive' | 'negative' | 'neutral'
  readonly value: string
}
type Classes = Partial<
  Record<
    'root' | 'label' | 'line' | 'value' | 'delta' | 'description' | 'media',
    string
  >
>
const sentimentOf = { up: 'positive', down: 'negative', flat: 'neutral' }
const glyphOf = { up: '↗', down: '↘', flat: '→' }

export type StatProps<Msg, R = never> = {
  readonly label: string
  readonly value: string
  readonly delta?: StatDelta
  readonly size?: 'sm' | 'md' | 'lg'
  readonly description?: string
  readonly media?: View.Input<Msg, R>
  readonly className?: string
  /** Accessible name of the rising trend arrow; `Increase` by default. */
  readonly increaseLabel?: string
  /** Accessible name of the falling trend arrow; `Decrease` by default. */
  readonly decreaseLabel?: string
  /** Accessible name of the flat trend arrow; `No change` by default. */
  readonly noChangeLabel?: string
}

/** The texts Stat announces, to translate them in one place. */
export type StatLabels = Pick<
  StatProps<never>,
  'increaseLabel' | 'decreaseLabel' | 'noChangeLabel'
>

/** The English texts Stat uses when no others are given. */
export const defaultStatLabels = {
  increaseLabel: 'Increase',
  decreaseLabel: 'Decrease',
  noChangeLabel: 'No change',
} satisfies Required<StatLabels>

export const StatBehavior = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    label,
    value,
    delta,
    size = 'md',
    description,
    media,
    className,
    increaseLabel = defaultStatLabels.increaseLabel,
    decreaseLabel = defaultStatLabels.decreaseLabel,
    noChangeLabel = defaultStatLabels.noChangeLabel,
  }: StatProps<NoInfer<Msg>, R>,
  styles: Classes = {},
) => {
  const trendLabel = {
    up: increaseLabel,
    down: decreaseLabel,
    flat: noChangeLabel,
  }
  return h.div
    .class(cn(styles.root, className))
    .attrs({ 'data-slot': 'stat', 'data-size': size })
    .children(
      h.span
        .class(styles.label)
        .attr('data-slot', 'stat-label')
        .children(label),
      h.span.class(styles.line).children(
        h.span
          .class(styles.value)
          .attrs({ 'data-slot': 'stat-value', 'data-size': size })
          .children(value),
        delta === undefined
          ? undefined
          : h.span
              .class(styles.delta)
              .attrs({
                'data-slot': 'stat-delta',
                'data-sentiment':
                  delta.sentiment ?? sentimentOf[delta.direction],
              })
              .children(
                h.span
                  .attrs({
                    'data-slot': 'stat-delta-glyph',
                    role: 'img',
                    'aria-label': trendLabel[delta.direction],
                  })
                  .children(glyphOf[delta.direction]),
                delta.value,
              ),
      ),
      description === undefined
        ? undefined
        : h.span
            .class(styles.description)
            .attr('data-slot', 'stat-description')
            .children(description),
      media === undefined
        ? undefined
        : h.div
            .class(styles.media)
            .attr('data-slot', 'stat-media')
            .children(media),
    )
}
