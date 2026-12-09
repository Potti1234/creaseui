import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import {
  StepperBehavior,
  stepConnectorTimings,
  stepProgress,
} from '../behaviors/stepper'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  TriangleAlert,
} from '../behaviors/icon-nodes'
import { IconSvgBehavior, type IconNode } from '../behaviors/icon-svg'
import { cn } from '../lib/cn'

type Options<Msg> = Parameters<typeof StepperBehavior<Msg>>[1]
export type StepperStep<Msg, R = never> = {
  readonly key: string
  readonly label: string
  readonly description?: string
  readonly status?: 'accent' | 'success' | 'warning' | 'error'
  readonly disabled?: boolean
  readonly optional?: boolean
  readonly indicator?: 'auto' | 'number' | 'none' | View.Content<Msg, R>
  readonly endContent?: View.Input<Msg, R>
  readonly content?: View.Input<Msg, R>
}
export type StepperProps<Msg, R = never> = Omit<
  Options<Msg>,
  'props' | 'view' | 'fallback'
> & {
  readonly id: string
  readonly activeStep: number
  readonly steps: readonly StepperStep<Msg, R>[]
  readonly orientation?: 'horizontal' | 'vertical'
  readonly indicatorPosition?: 'separated' | 'on-track'
  readonly density?: 'compact' | 'balanced' | 'spacious'
  readonly buttons?: boolean
  /** Accessible name of the step list; `Progress` by default. */
  readonly label?: string
  readonly minimumStepWidth?: number
  readonly collapsedVariant?:
    | 'withLabelAndControls'
    | 'withLabel'
    | 'hiddenLabel'
  readonly className?: string
  /** Accessible name of the compact previous button; `Previous step` by default. */
  readonly previousStepLabel?: string
  /** Accessible name of the compact next button; `Next step` by default. */
  readonly nextStepLabel?: string
  /** Marker after the label of an optional step; `(optional)` by default. */
  readonly optionalLabel?: string
}

/** The texts Stepper shows and announces, to translate them in one place. */
export type StepperLabels = Pick<
  StepperProps<never>,
  'label' | 'previousStepLabel' | 'nextStepLabel' | 'optionalLabel'
>

/** The English texts Stepper uses when no others are given. */
export const defaultStepperLabels = {
  label: 'Progress',
  previousStepLabel: 'Previous step',
  nextStepLabel: 'Next step',
  optionalLabel: '(optional)',
} satisfies Required<StepperLabels>

const glyphs = {
  accent: undefined,
  success: Check,
  warning: TriangleAlert,
  error: CircleAlert,
} satisfies Record<
  NonNullable<StepperStep<never>['status']>,
  IconNode | undefined
>
const tailwind = {
  root: 'grid min-w-0 gap-2',
  list: 'm-0 flex min-w-0 list-none gap-1 p-0 data-[orientation=vertical]:flex-col',
  item: 'relative flex min-w-0 flex-1 flex-col gap-1 data-[orientation=vertical]:flex-row data-[orientation=vertical]:gap-0.5 data-disabled:opacity-50',
  track:
    'relative h-1 w-full shrink-0 overflow-hidden rounded-full bg-border data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-1',
  onTrack:
    'relative flex min-h-4 min-w-4 items-center data-[orientation=vertical]:justify-center',
  trackMarker:
    'absolute start-0 top-1/2 -translate-y-1/2 rounded-full bg-background data-[orientation=vertical]:start-1/2 data-[orientation=vertical]:top-0 data-[orientation=vertical]:-translate-x-1/2 data-[orientation=vertical]:translate-y-0',
  fill: 'absolute inset-0 origin-left scale-x-0 rounded-[inherit] bg-primary transition-transform duration-(--step-duration) delay-(--step-delay) ease-linear motion-reduce:transition-none rtl:data-[orientation=horizontal]:origin-right data-filled:scale-x-100 data-[orientation=vertical]:origin-top data-[orientation=vertical]:scale-x-100 data-[orientation=vertical]:scale-y-0 data-[orientation=vertical]:data-filled:scale-y-100 data-[status=success]:bg-success data-[status=warning]:bg-warning data-[status=error]:bg-destructive',
  step: 'flex w-full min-w-0 items-center gap-2 rounded-md border-0 bg-transparent p-1 text-start text-sm text-foreground outline-none data-[density=balanced]:p-2 data-[density=spacious]:p-3 focus-visible:ring-2 focus-visible:ring-ring enabled:hover:bg-muted',
  indicator:
    'grid size-4 shrink-0 place-items-center rounded-full border border-input text-[10px] font-semibold data-[progress=completed]:border-primary data-[progress=completed]:bg-primary data-[progress=completed]:text-primary-foreground data-[progress=in-progress]:border-primary data-[progress=in-progress]:text-primary',
  text: 'min-w-0 flex-1',
  title: 'block truncate',
  description: 'block text-xs text-muted-foreground',
  content: 'min-w-0 px-2 pb-2 text-sm',
  compact: 'flex min-w-0 items-center justify-between gap-2 px-1 text-sm',
  control:
    'inline-grid size-6 shrink-0 place-items-center rounded border-0 bg-transparent text-foreground hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50',
}

export const Stepper = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    id,
    activeStep,
    steps,
    orientation = 'horizontal',
    indicatorPosition = 'separated',
    density = 'balanced',
    buttons,
    label = defaultStepperLabels.label,
    minimumStepWidth,
    collapsedVariant = 'withLabelAndControls',
    className,
    previousStepLabel = defaultStepperLabels.previousStepLabel,
    nextStepLabel = defaultStepperLabels.nextStepLabel,
    optionalLabel = defaultStepperLabels.optionalLabel,
    ...options
  }: StepperProps<NoInfer<Msg>, R>,
  styles: typeof tailwind = tailwind,
) =>
  StepperBehavior(h, {
    ...options,
    key: options.key ?? id,
    props: {
      active: activeStep,
      count: steps.length,
      orientation,
      minimumStepWidth,
    },
    view: stepper => {
      const selected = steps[stepper.active]
      const onTrack = indicatorPosition === 'on-track'
      const vertical = orientation === 'vertical'
      const railInset = { compact: '4px', balanced: '8px', spacious: '12px' }[
        density
      ]
      const relative = (delta: -1 | 1) => {
        let target = stepper.active + delta
        while (steps[target]?.disabled) target += delta
        const disabled = target < 0 || target >= steps.length
        return stepper
          .pick(
            h.button
              .class(styles.control)
              .attrs({
                'aria-label': delta < 0 ? previousStepLabel : nextStepLabel,
              })
              .disabled(disabled),
            target,
          )
          .children(
            IconSvgBehavior(h, {
              icon: delta < 0 ? ChevronLeft : ChevronRight,
              size: 'xs',
            }),
          )
      }
      return stepper
        .root(
          h.div.class(cn(styles.root, className)).attrs({
            id,
            'data-slot': 'stepper',
            'data-orientation': orientation,
            'data-indicator-position': indicatorPosition,
            'data-compact': stepper.compact ? '' : undefined,
          }),
        )
        .children(
          h.ol
            .class(styles.list)
            .style(onTrack ? { gap: '0' } : {})
            .attrs({
              'aria-label': label,
              'data-slot': 'stepper-list',
              'data-orientation': orientation,
              role: 'list',
            })
            .children(
              steps.map((step, index) => {
                const progress = stepProgress(index, stepper.active)
                const status = step.status ?? 'accent'
                const icon = glyphs[status]
                const indicator = step.indicator ?? 'auto'
                const mark =
                  indicator === 'none'
                    ? undefined
                    : typeof indicator !== 'string'
                      ? indicator
                      : h.span
                          .class(styles.indicator)
                          .attrs({
                            'aria-hidden': 'true',
                            'data-progress': progress,
                          })
                          .children(
                            indicator === 'number'
                              ? String(index + 1)
                              : icon !== undefined
                                ? IconSvgBehavior(h, { icon, size: '3xs' })
                                : progress === 'completed'
                                  ? IconSvgBehavior(h, {
                                      icon: Check,
                                      size: '3xs',
                                    })
                                  : String(index + 1),
                          )
                const attributes = {
                  'data-slot': 'stepper-label',
                  'data-density': density,
                }
                const words = [
                  !onTrack ? mark : undefined,
                  h.span
                    .class(styles.text)
                    .style(onTrack && !vertical ? { textAlign: 'center' } : {})
                    .children(
                      h.span
                        .class(styles.title)
                        .children(
                          step.label,
                          step.optional ? ` ${optionalLabel}` : undefined,
                        ),
                      step.description === undefined
                        ? undefined
                        : h.span
                            .class(styles.description)
                            .children(step.description),
                    ),
                ]
                const timings = stepConnectorTimings({
                  active: stepper.active,
                  previous: stepper.previous,
                  index,
                  orientation,
                  onTrack,
                  hasContent: step.content !== undefined,
                })
                const connector = (
                  segment: keyof typeof timings,
                  filled: boolean,
                  visible = true,
                ) =>
                  h.div
                    .class(styles.track)
                    .style(
                      onTrack
                        ? {
                            borderRadius: '0',
                            visibility: visible ? 'visible' : 'hidden',
                            ...(vertical
                              ? segment === 'entry'
                                ? { height: railInset }
                                : { flex: '1 1 0', minHeight: '8px' }
                              : { flex: '1 1 0', minWidth: '2px' }),
                          }
                        : {},
                    )
                    .attrs({
                      'aria-hidden': 'true',
                      'data-slot': 'stepper-connector',
                      'data-segment': segment,
                      'data-orientation': orientation,
                    })
                    .children(
                      h.span
                        .class(styles.fill)
                        .style({
                          '--step-duration': timings[segment].duration,
                          '--step-delay': timings[segment].delay,
                        })
                        .attrs({
                          'data-orientation': orientation,
                          'data-status': status,
                          'data-filled': filled ? '' : undefined,
                        }),
                    )
                const marker =
                  mark === undefined
                    ? undefined
                    : h.span
                        .class(styles.trackMarker)
                        .style({
                          position: 'static',
                          flexShrink: '0',
                          transform: 'none',
                          translate: 'none',
                        })
                        .attrs({
                          'aria-hidden': 'true',
                          'data-slot': 'stepper-track-marker',
                        })
                        .children(mark)
                const onTrackRail = () =>
                  h.div
                    .class(styles.onTrack)
                    .attr('data-orientation', orientation)
                    .style(
                      vertical
                        ? {
                            width: '16px',
                            flexShrink: '0',
                            flexDirection: 'column',
                            alignItems: 'center',
                          }
                        : {},
                    )
                const rail = onTrack
                  ? onTrackRail().children(
                      connector('entry', index <= stepper.active, index > 0),
                      marker,
                      connector(
                        'rail',
                        index < stepper.active,
                        index < steps.length - 1,
                      ),
                    )
                  : connector('entry', index <= stepper.active)
                const stepLabel = buttons
                  ? stepper
                      .pick(
                        h.button
                          .class(styles.step)
                          .attrs(attributes)
                          .disabled(step.disabled === true),
                        index,
                      )
                      .children(words)
                  : h.div.class(styles.step).attrs(attributes).children(words)
                const content =
                  step.content === undefined
                    ? undefined
                    : h.div
                        .class(styles.content)
                        .attr('data-slot', 'stepper-content')
                        .children(step.content)
                const verticalOnTrack = onTrack && vertical
                const rowStyle = { display: 'flex', gap: '4px' }
                return h.li
                  .key(step.key)
                  .class(styles.item)
                  .style(
                    verticalOnTrack
                      ? { flexDirection: 'column', gap: '0' }
                      : {},
                  )
                  .attrs({
                    'data-slot': 'stepper-item',
                    'data-orientation': orientation,
                    'data-progress': progress,
                    'data-disabled': step.disabled ? '' : undefined,
                    'aria-current':
                      progress === 'in-progress' ? 'step' : undefined,
                    'aria-label': stepper.compact ? step.label : undefined,
                  })
                  .children(
                    verticalOnTrack
                      ? h.div
                          .style(rowStyle)
                          .children(
                            rail,
                            h.div
                              .class(styles.text)
                              .children(stepLabel, step.endContent),
                          )
                      : rail,
                    verticalOnTrack
                      ? content === undefined
                        ? undefined
                        : h.div
                            .style(rowStyle)
                            .children(
                              onTrackRail().children(
                                connector(
                                  'content',
                                  index < stepper.active,
                                  index < steps.length - 1,
                                ),
                              ),
                              h.div.class(styles.text).children(content),
                            )
                      : stepper.compact
                        ? undefined
                        : h.div
                            .class(styles.text)
                            .children(stepLabel, content, step.endContent),
                  )
              }),
            ),
          !stepper.compact ||
            collapsedVariant === 'hiddenLabel' ||
            selected === undefined
            ? undefined
            : h.div
                .class(styles.compact)
                .attrs({
                  'data-slot': 'stepper-compact',
                  'aria-live': 'polite',
                })
                .children(
                  collapsedVariant === 'withLabelAndControls' && buttons
                    ? relative(-1)
                    : undefined,
                  h.div
                    .class(
                      'flex min-w-0 grow flex-col items-center gap-0.5 text-center',
                    )
                    .children(
                      h.div
                        .class('flex min-w-0 items-center gap-2')
                        .children(
                          h.span
                            .class(
                              'grid size-4 shrink-0 place-items-center rounded-full border border-primary',
                            )
                            .children(
                              h.span.class('size-1.5 rounded-full bg-primary'),
                            ),
                          h.span
                            .class('truncate text-sm font-medium')
                            .children(selected.label),
                        ),
                    ),
                  collapsedVariant === 'withLabelAndControls' && buttons
                    ? relative(1)
                    : undefined,
                ),
        )
    },
  })
