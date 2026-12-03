import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { CheckboxBehavior } from '../behaviors/checkbox'
import { Check, Minus } from '../behaviors/icon-nodes'
import { IconSvgBehavior } from '../behaviors/icon-svg'
import { cn } from '../lib/cn'

type CheckboxOptions<Msg> = Parameters<typeof CheckboxBehavior<Msg>>[1]

const tailwind = {
  field: 'flex items-start gap-2',
  control:
    'grid size-4 shrink-0 place-items-center rounded-[4px] border border-input bg-transparent p-0 text-xs leading-none shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground dark:bg-input/30 dark:data-checked:bg-primary dark:data-indeterminate:bg-primary',
  /* One line of the label (text-sm, 1.25rem): the box centers the control
     on the first line, also when the label wraps or the control is larger. */
  controlBox: 'flex h-5 shrink-0 items-center',
  text: 'grid min-w-0 gap-1',
  label: 'text-sm font-medium select-none',
  description: 'text-sm text-muted-foreground',
}
/* Parts added after the other design systems mapped their styles: a system
   that leaves them out keeps the control without the box. */
type AddedPart = 'controlBox'
type Styles = Omit<typeof tailwind, AddedPart> &
  Partial<Pick<typeof tailwind, AddedPart>>

export const Checkbox = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    id,
    label,
    description,
    ariaLabel,
    invalid,
    className,
    ...options
  }: Omit<CheckboxOptions<Msg>, 'view' | 'fallback'> & {
    readonly id: string
    readonly label?: View.Input<NoInfer<Msg>, R>
    readonly description?: View.Input<NoInfer<Msg>, R>
    readonly ariaLabel?: string
    readonly invalid?: boolean
    readonly className?: string
  },
  styles: Styles = tailwind,
) => {
  const descriptionId =
    description === undefined ? undefined : `${id}-description`
  const hasText = label !== undefined || description !== undefined
  return CheckboxBehavior(h, {
    ...options,
    // Several checkboxes in one view need distinct keys; the id is one.
    key: options.key ?? id,
    props: { uncheckedValue: '', ...options.props, id },
    view: checkbox => {
      const control = checkbox
        .root(h.button.class(cn(styles.control, className)))
        .attrs({
          'aria-label': ariaLabel,
          'aria-describedby': descriptionId,
          'aria-invalid': invalid ? 'true' : undefined,
          'data-slot': 'checkbox',
        })
        .children(
          checkbox.checked || checkbox.indeterminate
            ? checkbox
                .indicator(
                  h.span.style({ display: 'grid', placeContent: 'center' }),
                )
                .children(
                  IconSvgBehavior(h, {
                    icon: checkbox.indeterminate ? Minus : Check,
                    size: 'xs',
                  }),
                )
            : undefined,
        )
      return h.div
        .class(styles.field)
        .attr('data-slot', 'checkbox-field')
        .children(
          hasText && styles.controlBox !== undefined
            ? h.span
                .class(styles.controlBox)
                .attr('data-slot', 'checkbox-control')
                .children(control)
            : control,
          hasText
            ? h.div
                .class(styles.text)
                .children(
                  label === undefined
                    ? undefined
                    : h.label
                        .class(styles.label)
                        .attr('for', id)
                        .children(label),
                  description === undefined
                    ? undefined
                    : h.div
                        .class(styles.description)
                        .attr('id', descriptionId)
                        .children(description),
                )
            : undefined,
        )
    },
  })
}
