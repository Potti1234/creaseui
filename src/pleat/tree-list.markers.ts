import { When } from '@pleat/core'
/* Marker on each interactive <li> so the row's focus ring can follow the
   focusable treeitem without descending into nested treeitems. */
export const treeItemScope: ReturnType<typeof When.marker> =
  When.marker('tree-item-scope')
