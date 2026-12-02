import type { Html } from 'effect/ui/html'

import { iconNodes } from './icon-nodes'

/* The built-in set holds the Lucide icons that creaseui's own components and
   demos use, so a component never needs an extra package. Any other Lucide
   icon comes from the `lucide` package, which exports each icon in exactly
   this node format and tree-shakes per icon: pass it as `icon`. */
export type IconName = keyof typeof iconNodes
export const iconNames = Object.keys(iconNodes) as readonly IconName[]
export const hasIcon = (name: string): name is IconName =>
  Object.hasOwn(iconNodes, name)

/** One SVG child per entry, as `lucide` exports it: `import { MapPin } from 'lucide'`. */
export type IconNode = ReadonlyArray<
  readonly [tag: string, attributes: Readonly<Record<string, string | number | undefined>>]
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
export type IconSource =
  | {
      /** A built-in icon by name. */
      readonly name: IconName
      readonly icon?: never
    }
  | {
      /** Any Lucide icon from the `lucide` package, e.g. `icon: MapPin`. */
      readonly icon: IconNode
      readonly name?: never
    }
export type IconProps = IconSource & {
  readonly size?: IconSize
  readonly tone?: 'muted' | 'primary'
  readonly rotation?: 0 | 90 | 180
  readonly filled?: boolean
  readonly ariaLabel?: string
  readonly dataIcon?: 'inline-start' | 'inline-end'
  readonly className?: string
}

const nodesOf = (source: IconSource) => {
  if (source.icon !== undefined) return { nodes: source.icon, missing: undefined }
  return hasIcon(source.name)
    ? { nodes: iconNodes[source.name], missing: undefined }
    : { nodes: iconNodes['circle-question-mark'], missing: source.name }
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

export const IconBehavior = <Msg>(
  h: Html.H<Msg>,
  {
    size,
    tone,
    rotation,
    filled,
    ariaLabel,
    dataIcon,
    className,
    ...source
  }: IconProps,
) => {
  const dimensions = size === undefined ? '1em' : String(sizes[size])
  const { nodes, missing } = nodesOf(source)
  const style = h.span.style({
    color:
      tone === 'muted'
        ? 'var(--muted-foreground)'
        : tone === 'primary'
          ? 'var(--primary)'
          : undefined,
    transform: rotation === undefined ? undefined : `rotate(${rotation}deg)`,
  }).elementAttrs.style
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
      'data-icon-missing': missing,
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
      nodes.map(([tag, attributes], index) =>
        h.el(tag).key(String(index)).attrs(svgAttributes(attributes)),
      ),
    )
}
