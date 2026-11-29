# Tree Reorder

Tree Reorder works on the visible rows of a tree as flat `{ key, depth }` entries in reading order. Moving a row moves its whole subtree; descendants keep their depth relative to the moving root.

In Tree List, `reorderable` wires the behavior. Shift+Space picks up the focused item. Up and Down move it past other visible rows, inline-end and inline-start change its depth within the range allowed by its neighbors, Home and End move it to the first or last slot, Enter or Space drops it, and Escape or Tab cancels. Hidden rows are preserved, disabled rows cannot move but other rows can move around them, and assertive announcements report the current parent and position.

Pointer reordering follows the same flat-row model. Vertical position chooses the insertion slot between visible rows and horizontal distance from the grab point changes depth by `indent` pixels (24 by default), respecting `maxDepth` and the neighboring rows. Releasing the pointer commits the nearest fitting placement; Escape, pointer cancellation and window blur cancel the drag. Focus returns to the moved row after a commit, including pointer drags whose DOM node moved.

Applications can use `TreeReorder.movedRows` or the `CommittedRows` outmessage to update their own nested data. In controlled mode the behavior keeps committed rows pending until `setRows` receives matching owner rows; `settle` discards stale pending state. Tree List settles a proposal after its commit turn, so an owner either applies the `TreeReordered` rows or the authoritative order returns. `itemsFromRows` and `rowsFromItems` in Tree List are the conversion helpers used by the proof component.

The Foldkit port keeps ui-sdk's flat-row algorithms and imperative `grab`, `place`, `drop`, `cancel` and `move` operations, but replaces per-row `bind` registration with one surface `Mount` using event delegation. That is a better fit for Foldkit because rows can be keyed, moved and remounted without rebinding behavior state. The floating preview is likewise caller-rendered through `preview` and `previewAttributes` instead of a hidden DOM clone, keeping markup and styling in the view while the behavior stays headless.
