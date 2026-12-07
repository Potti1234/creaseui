import type { Html } from 'effect/ui/html'

/* Renders icon nodes and nothing else: it does not know the built-in names,
   so a component that imports its one or two glyphs from `./icon-nodes`
   (`import { Check } from './icon-nodes'`) bundles only those, not the whole
   built-in set behind `IconBehavior`'s `name`. */

/** One SVG child per entry, as `lucide` exports it: `import { MapPin } from 'lucide'`. */
export type IconNode = ReadonlyArray<
  readonly [
    tag: string,
    attributes: Readonly<Record<string, string | number | undefined>>,
  ]
>

const sizes = {
  '3xs': 8,
  '2xs': 12,
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
}
export type IconSize = keyof typeof sizes
export type IconStyleProps = {
  readonly size?: IconSize
  readonly tone?: 'muted' | 'primary'
  readonly rotation?: 0 | 90 | 180
  readonly filled?: boolean
  readonly ariaLabel?: string
  readonly dataIcon?: 'inline-start' | 'inline-end'
  readonly className?: string
}
export type IconSvgProps = IconStyleProps & {
  /** The glyph: from `./icon-nodes` or from the `lucide` package. */
  readonly icon: IconNode
  /** The unknown name `IconBehavior` stood in for (`data-icon-missing`). */
  readonly missingName?: string
}

/* Lucide types attributes as optional numbers or strings; SVG attributes are
   strings, and an absent value means no attribute. */
const svgAttributes = (
  attributes: Readonly<Record<string, string | number | undefined>>,
) =>
  Object.fromEntries(
    Object.entries(attributes).flatMap(([key, value]) =>
      value === undefined ? [] : [[key, String(value)]],
    ),
  )

export const IconSvgBehavior = <Msg>(
  h: Html.H<Msg>,
  {
    icon,
    missingName,
    size,
    tone,
    rotation,
    filled,
    ariaLabel,
    dataIcon,
    className,
  }: IconSvgProps,
) => {
  const dimensions = size === undefined ? '1em' : String(sizes[size])
  const style = h.span.style({
    color:
      tone === 'muted'
        ? 'var(--muted-foreground)'
        : tone === 'primary'
          ? 'var(--primary)'
          : undefined,
    transform: rotation === undefined ? undefined : `rotate(${rotation}deg)`,
  }).elementAttrs['style']
  return h.svg
    .attrs({
      class: className,
      style,
      'data-slot': 'icon',
      'data-icon': dataIcon,
      'data-rotation': rotation === undefined ? undefined : String(rotation),
      'aria-hidden': ariaLabel === undefined ? 'true' : undefined,
      role: ariaLabel === undefined ? undefined : 'img',
      'aria-label': ariaLabel,
      'data-icon-missing': missingName,
      width: dimensions,
      height: dimensions,
      viewBox: '0 0 24 24',
      fill: filled ? 'currentColor' : 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    })
    .children(
      icon.map(([tag, attributes], index) =>
        h.el(tag).key(String(index)).attrs(svgAttributes(attributes)),
      ),
    )
}
