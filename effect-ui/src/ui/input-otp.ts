import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { InputOtpBehavior } from '../behaviors/input-otp'
import { cn } from '../lib/cn'

type Options<Msg> = Parameters<typeof InputOtpBehavior<Msg>>[1]

const tailwind = {
  root: 'inline-flex items-center',
  group: 'flex items-center gap-1',
  slot: 'size-9 rounded-md border border-input bg-background text-center text-sm tabular-nums shadow-xs outline-none focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:opacity-50 aria-invalid:border-destructive',
}

export type InputOtpProps<Msg, R = never> = Omit<
  Options<Msg>,
  'view' | 'fallback'
> & {
  /** Accessible name of the group; `One-time password` by default. */
  readonly ariaLabel?: string
  /**
   * Accessible name of one character field, from the group's name, the
   * field's 1-based position and the field count; `{label}, character
   * {position} of {count}` by default.
   */
  readonly characterLabel?: (args: {
    readonly label: string
    readonly position: number
    readonly count: number
  }) => string
  readonly invalid?: boolean
  readonly className?: string
  readonly groupClassName?: string
  readonly slotClassName?: string
  readonly pattern?: RegExp
  readonly separator?: (
    index: number,
  ) => View.Content<NoInfer<Msg>, R> | undefined
}

/** The texts Input OTP announces, to translate them in one place. */
export type InputOtpLabels = Pick<
  InputOtpProps<never>,
  'ariaLabel' | 'characterLabel'
>

/** The English texts Input OTP uses when no others are given. */
export const defaultInputOtpLabels = {
  ariaLabel: 'One-time password',
  characterLabel: ({ label, position, count }) =>
    `${label}, character ${position} of ${count}`,
} satisfies Required<InputOtpLabels>

export const InputOtp = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    ariaLabel = defaultInputOtpLabels.ariaLabel,
    characterLabel = defaultInputOtpLabels.characterLabel,
    invalid = false,
    className,
    groupClassName,
    slotClassName,
    separator,
    pattern,
    ...options
  }: InputOtpProps<Msg, R>,
  styles: typeof tailwind = tailwind,
) =>
  InputOtpBehavior(h, {
    ...options,
    props:
      pattern === undefined
        ? options.props
        : {
            ...options.props,
            pattern: { source: pattern.source, flags: pattern.flags },
          },
    view: otp => {
      const slots = otp
        .root(
          h.div.class(cn(styles.root, className)).attrs({
            'data-slot': 'input-otp',
            role: 'group',
            'aria-label': ariaLabel,
          }),
        )
        .children(
          h.div.class(cn(styles.group, groupClassName)).children(
            Array.from({ length: otp.length }, (_, index) => [
              index === 0 ? undefined : separator?.(index),
              otp.input({
                index,
                element: h.input
                  .key(String(index))
                  .class(cn(styles.slot, slotClassName))
                  .attrs({
                    'data-slot': 'input-otp-slot',
                    'aria-label': characterLabel({
                      label: ariaLabel,
                      position: index + 1,
                      count: otp.length,
                    }),
                    'aria-invalid': invalid ? 'true' : undefined,
                  }),
              }),
            ]).flat(),
          ),
        )
      return otp.guard === null
        ? slots
        : otp.guard(h.div.style({ display: 'contents' })).children(slots)
    },
  })
