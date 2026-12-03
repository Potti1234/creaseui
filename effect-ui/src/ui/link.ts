import type { Html } from 'effect/ui/html'

import { LinkBehavior, type LinkProps } from '../behaviors/link'
import { definedProps } from '../lib/defined'
import { Tooltip } from './tooltip'

const tailwind = {
  root: 'inline-flex items-center gap-0.5 border-0 bg-transparent p-0 text-start [font:inherit] text-inherit no-underline outline-none transition-colors enabled:cursor-pointer data-underline:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 [@media(hover:hover)]:hover:underline',
  /* `variant: 'plain'`: a card or row as a link. Block, the color of its
     surroundings, no hover underline; `className` sets layout and surface. */
  plain:
    'block border-0 bg-transparent p-0 text-start [font:inherit] text-inherit no-underline outline-none transition-colors enabled:cursor-pointer data-underline:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-50',
  newTabLabel: 'sr-only',
}
/* Parts added after the other design systems mapped their styles: a system
   that leaves them out gets the Tailwind classes. */
type AddedPart = 'plain'
type Styles = Omit<typeof tailwind, AddedPart> &
  Partial<Pick<typeof tailwind, AddedPart>>

export const Link = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    tooltip,
    ...options
  }: LinkProps<NoInfer<Msg>, R> & {
    readonly tooltip?: Omit<Parameters<typeof Tooltip<Msg, R>>[1], 'trigger'>
  },
  styles: Styles = tailwind,
  renderTooltip: typeof Tooltip = Tooltip,
) => {
  const trigger = LinkBehavior(h, options, {
    ...styles,
    plain: styles.plain ?? tailwind.plain,
  })
  return tooltip === undefined || options.disabled
    ? trigger
    : // Several tooltip links in one view need distinct keys; the target
      // identifies each link unless the tooltip has its own key.
      renderTooltip(h, {
        ...tooltip,
        ...definedProps({ key: tooltip.key ?? options.href }),
        trigger,
      })
}
