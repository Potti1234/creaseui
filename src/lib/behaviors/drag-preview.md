# DragPreview

`bindDragPreview(element, { x, y })` ports the opt-in DOM preview from
`@ui-sdk/core` beta.13. It makes a fixed-position copy at the element's client
rect, retains basic typography and box styles, and uses a manual popover for
the native top layer when available. Otherwise it renders in the document body
as an ordinary fixed overlay and cannot appear above a native modal dialog.
The copy is inert, hidden from assistive
technology, and ignored by pointer hit testing. IDs and radio/details group
names are removed from the copy, not the original.

Own the preview in the same Mount scope as your pointer binding. Create it
once the drag crosses its activation threshold, passing the original
`pointerdown` client coordinates. On each move call `preview.move(x, y)` with
client coordinates; the copy stays at the same offset from the pointer. Call
`preview.remove()` on drop, cancellation and unmount. The resource owns no
drag state, listeners, hit testing or commit logic. Use a presentational
source element; this snapshots its DOM, not all ancestor-dependent styling.

Existing Resizable, Drawer, Color Picker, Lightbox, and sorting gestures do
not opt in. Transfer and TreeReorder can still render their own previews from
their Models when they need custom content.

Try the [standalone example](../../docs/examples/drag-preview/index.html) at
`/src/docs/examples/drag-preview/` with `npm run dev`. The copy follows the
card outside a clipped modal; release or press Escape to remove it.
