import type { Html } from 'effect/ui/html'

import { CircleQuestionMark, iconNodes } from './icon-nodes'
import { IconSvgBehavior, type IconNode, type IconStyleProps } from './icon-svg'

export type { IconNode, IconSize } from './icon-svg'

/* The built-in set holds the Lucide icons that creaseui's own components and
   demos use, so a component never needs an extra package. Any other Lucide
   icon comes from the `lucide` package, which exports each icon in exactly
   this node format and tree-shakes per icon: pass it as `icon`. Looking an
   icon up by `name` bundles the whole built-in set; components that need one
   or two glyphs render them with `IconSvgBehavior` instead. */
export type IconName = keyof typeof iconNodes
export const hasIcon = (name: string): name is IconName =>
  Object.hasOwn(iconNodes, name)
const builtInNames = (): readonly IconName[] =>
  Object.keys(iconNodes).filter(hasIcon)
export const iconNames = /* @__PURE__ */ builtInNames()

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
export type IconProps = IconSource & IconStyleProps

const nodesOf = (source: IconSource) => {
  if (source.icon !== undefined) return { icon: source.icon }
  return hasIcon(source.name)
    ? { icon: iconNodes[source.name] }
    : { icon: CircleQuestionMark, missingName: source.name }
}

export const IconBehavior = <Msg>(h: Html.H<Msg>, props: IconProps) =>
  IconSvgBehavior(h, { ...props, ...nodesOf(props) })
