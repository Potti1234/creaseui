import * as stylex from '@stylexjs/stylex'

/* Marker on each interactive <li> so the row's focus ring can follow the
   focusable treeitem without descending into nested treeitems. */
export const treeItemScope: ReturnType<typeof stylex.defineMarker> =
  stylex.defineMarker()
