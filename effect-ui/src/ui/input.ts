import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { InputBehavior } from '../behaviors/input'
import { cn } from '../lib/cn'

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

/* An `aria-invalid` already on the element, such as a Field control's. */
const keptAriaInvalid = (current: string | undefined) =>
  current === 'true' ||
  current === 'false' ||
  current === 'grammar' ||
  current === 'spelling'
    ? current
    : undefined

const tailwind = {
  field: 'grid gap-2',
  label: 'text-sm leading-none font-medium',
  description: 'text-sm text-muted-foreground',
  control:
    'h-8 w-full min-w-0 rounded-md border border-input bg-background px-2.5 py-1 text-base text-foreground shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50 md:text-sm file:mr-2 file:border-0 file:bg-transparent file:text-sm file:font-medium',
}

export const Input = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    id,
    label,
    description,
    readOnly = false,
    invalid,
    className,
    element: base = h.input,
    type,
    name,
    placeholder,
    autoComplete,
    inputMode,
    ariaLabel,
    attrs,
    onChange,
    onBlur,
    ...options
  }: Parameters<typeof InputBehavior<Msg, R>>[1] & {
    readonly id: string
    readonly label?: View.Input<NoInfer<Msg>, R>
    readonly description?: View.Input<NoInfer<Msg>, R>
    readonly readOnly?: boolean
    readonly invalid?: boolean
    readonly className?: string
    /** The native `type`, such as `email`, `tel` or `time`. */
    readonly type?: string
    readonly name?: string
    readonly placeholder?: string
    /** The native `autocomplete` token. */
    readonly autoComplete?: string
    /** The native `inputmode`. */
    readonly inputMode?:
      | 'none'
      | 'text'
      | 'decimal'
      | 'numeric'
      | 'tel'
      | 'search'
      | 'email'
      | 'url'
    readonly ariaLabel?: string
    /** Further native attributes, applied after the typed options. */
    readonly attrs?: Readonly<Record<string, string | undefined>>
    /** The native `change` event, e.g. a committed `type="time"` value. */
    readonly onChange?: (value: string) => NoInfer<Msg>
    readonly onBlur?: NoInfer<Msg>
  },
  styles: typeof tailwind = tailwind,
) => {
  const configured = base.attrs({
    ...defined({
      type,
      name,
      placeholder,
      autocomplete: autoComplete,
      inputmode: inputMode,
      'aria-label': ariaLabel,
    }),
    ...attrs,
  })
  const changed =
    onChange === undefined
      ? configured
      : configured.on('change', ({ value }) => onChange(value))
  const element = onBlur === undefined ? changed : changed.on('blur', onBlur)
  const descriptionId =
    description === undefined ? undefined : `${id}-description`
  const describedBy = [element.elementAttrs['aria-describedby'], descriptionId]
    .filter(Boolean)
    .join(' ')
  const control = InputBehavior(h, {
    ...options,
    onUpdate: readOnly ? undefined : options.onUpdate,
    element: element
      .attr(
        'class',
        cn(styles.control, className, element.elementAttrs['class']),
      )
      .attrs({
        id,
        'data-slot': 'input',
        'aria-describedby': describedBy || undefined,
        'aria-invalid': invalid
          ? 'true'
          : keptAriaInvalid(element.elementAttrs['aria-invalid']),
        readonly: readOnly ? '' : element.elementAttrs['readonly'],
      }),
  })
  return label === undefined && description === undefined
    ? control
    : h.div
        .class(styles.field)
        .attr('data-slot', 'input-field')
        .children(
          label === undefined
            ? undefined
            : h.label.class(styles.label).attr('for', id).children(label),
          control,
          description === undefined
            ? undefined
            : h.p
                .class(styles.description)
                .attr('id', descriptionId)
                .children(description),
        )
}
