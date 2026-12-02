# Tree Reorder

Tree Reorder works on tree rows as flat `{ key, depth }` entries in reading order. Moving a row moves its whole subtree; descendants keep their depth relative to the moving root. `subtreeEnd`, `placeOf`, `depthRange` and `movedRows` expose the row arithmetic, while `treeReorderMessage` supplies the default English announcements.

The primitive has two interaction policies through the same draft/commit engine:

- `interaction: 'ui-sdk'` (the behavior default) follows ui-sdk: Up and Down move past visible flat rows, inline-start/end change depth continuously, Home and End move to the first or last slot, and pointer drags choose a live vertical insertion slot plus horizontal depth in `indent` pixels.
- `interaction: 'sibling'` preserves the Tree List contract shipped before the port: Up and Down move only among siblings, inline-end indents under the previous sibling, inline-start outdents beside the parent, Home and End do not reorder, and a pointer drop over the middle third of a row nests into it while the upper or lower half reorders before or after it.

Tree List passes `interaction: 'sibling'`, so `reorderable` keeps its existing keyboard and mouse behavior. Shift+Space picks up the focused item, Enter or Space drops it, and Escape or Tab cancels. Hidden rows are preserved, disabled rows cannot move or be nesting targets, and assertive announcements report the current parent and position. Focus returns to the moved row after a commit, including pointer drags whose DOM node moved. When a descendant focusable inside the row was active at pickup, its index is captured (`focusableIndex`) and the matching control is focused again after the move (`focusableAt`), falling back to the row itself when that control no longer exists — the beta.13 nested-focus behavior.

Applications can use `TreeReorder.movedRows` or the `CommittedRows` outmessage to update their own nested data. In controlled mode the behavior keeps committed rows pending until `setRows` receives matching owner rows; `settle` discards stale pending state. Tree List settles a proposal after its commit turn, so an owner either applies the `TreeReordered` rows or the authoritative order returns. `itemsFromRows` and `rowsFromItems` in Tree List are the conversion helpers used by the proof component.

The existing nested-tree helpers remain part of the module: `Placement`, `placementFor`, and the nested-data overload of `place`. They preserve the pre-parity public API, including cycle prevention and unchanged object identity for unaffected items, while interactive reordering shares the single flat-row draft engine above.

The Foldkit port keeps ui-sdk's flat-row algorithms and imperative `grab`, `place`, `drop`, `cancel` and `move` operations, but replaces per-row `bind` registration with one surface `Mount` using event delegation. That is a better fit for Foldkit because rows can be keyed, moved and remounted without rebinding behavior state. The floating preview is likewise caller-rendered through `preview` and `previewAttributes` instead of a hidden DOM clone, keeping markup and styling in the view while the behavior stays headless.
