import type { Html } from 'effect/ui/html'

import { IconBehavior, type IconProps } from '../behaviors/icon'
import { IconSvgBehavior, type IconSvgProps } from '../behaviors/icon-svg'
import { cn } from '../lib/cn'
export {
  hasIcon,
  iconNames,
  type IconName,
  type IconNode,
  type IconProps,
  type IconSource,
  type IconSize,
} from '../behaviors/icon'
export type { IconSvgProps } from '../behaviors/icon-svg'

const tailwind = {
  root: 'inline-block shrink-0 align-middle data-rotation:transition-transform motion-reduce:transition-none',
}

/** A built-in icon by `name`, or any Lucide icon as `icon`. A `name` bundles
 *  the whole built-in set; `IconSvg` takes only nodes and bundles just those. */
export const Icon = <Msg>(
  h: Html.H<Msg>,
  { className, ...options }: IconProps,
  styles: typeof tailwind = tailwind,
) =>
  IconBehavior(h, {
    ...options,
    className: cn(styles.root, className),
  })

/** `Icon` for nodes only: `IconSvg(h, { icon: Check })` with `Check` from
 *  `../behaviors/icon-nodes` or from the `lucide` package. */
export const IconSvg = <Msg>(
  h: Html.H<Msg>,
  { className, ...options }: Omit<IconSvgProps, 'missingName'>,
  styles: typeof tailwind = tailwind,
) =>
  IconSvgBehavior(h, {
    ...options,
    className: cn(styles.root, className),
  })
