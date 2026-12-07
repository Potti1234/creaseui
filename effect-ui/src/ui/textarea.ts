import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import {
  TextareaBehavior,
  type TextareaBehaviorProps,
} from '../behaviors/textarea'
import { cn } from '../lib/cn'

/* `invalid` wins; unset, the element keeps an aria-invalid it already has,
   such as the one a Field control part sets. */
const ariaInvalid = (invalid: boolean | undefined, current?: string) =>
  invalid === undefined
    ? current === 'true' ||
      current === 'false' ||
      current === 'grammar' ||
      current === 'spelling'
      ? current
      : undefined
    : invalid
      ? 'true'
      : 'false'

/* Typed options only set the attributes they are given, so an attribute
   already on `element` stays unless `attrs` overrides it. */
const defined = (
  entries: Readonly<Record<string, string | undefined>>,
): Record<string, string> =>
  Object.fromEntries(
    Object.entries(entries).filter(
      (entry): entry is [string, string] => entry[1] !== undefined,
    ),
  )

const tailwind = {
  field: 'grid gap-2',
  label: 'text-sm font-medium',
  description: 'text-sm text-muted-foreground',
  control:
    'min-h-16 w-full min-w-0 rounded-md border border-input bg-background px-2.5 py-2 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive md:text-sm',
}

export const Textarea = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    id,
    label,
    description,
    invalid,
    resize = 'vertical',
    className,
    element: base = h.textarea,
    name,
    placeholder,
    ariaLabel,
    rows,
    attrs,
    ...options
  }: TextareaBehaviorProps<NoInfer<Msg>, R> & {
    readonly id: string
    readonly label?: View.Input<NoInfer<Msg>, R>
    readonly description?: View.Input<NoInfer<Msg>, R>
    readonly invalid?: boolean
    readonly resize?: 'none' | 'vertical' | 'horizontal' | 'both'
    readonly className?: string
    readonly name?: string
    readonly placeholder?: string
    readonly ariaLabel?: string
    readonly rows?: number
    /** Further native attributes, applied after the typed options. */
    readonly attrs?: Readonly<Record<string, string | undefined>>
  },
  styles: typeof tailwind = tailwind,
) => {
  const element = base.attrs({
    ...defined({
      name,
      placeholder,
      'aria-label': ariaLabel,
      rows: rows === undefined ? undefined : String(rows),
    }),
    ...attrs,
  })
  const descriptionId =
    description === undefined ? undefined : `${id}-description`
  const describedBy = [element.elementAttrs['aria-describedby'], descriptionId]
    .filter(Boolean)
    .join(' ')
  const control = TextareaBehavior(h, {
    ...options,
    element: element
      .attr(
        'class',
        cn(styles.control, className, element.elementAttrs['class']),
      )
      .attrs({
        id,
        'aria-describedby': describedBy || undefined,
        'aria-invalid': ariaInvalid(
          invalid,
          element.elementAttrs['aria-invalid'],
        ),
        'data-resize': resize,
      })
      .style({ resize }),
  })
  return label === undefined && description === undefined
    ? control
    : h.div
        .class(styles.field)
        .attrs({
          'data-slot': 'textarea-field',
          'data-state': invalid ? 'invalid' : 'valid',
        })
        .children(
          label === undefined
            ? undefined
            : h.label
                .class(styles.label)
                .attrs({ for: id, 'data-slot': 'textarea-label' })
                .children(label),
          control,
          description === undefined
            ? undefined
            : h.p
                .class(styles.description)
                .attrs({
                  id: descriptionId,
                  'data-slot': 'textarea-description',
                })
                .children(description),
        )
}
