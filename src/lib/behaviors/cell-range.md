# Cell Range

`createCellRange({ rows, columns })` owns rectangular cell-selection state in
a serializable `Model`: `maybeRange` is an `Option` holding the anchor and end
cells. It is pure Foldkit state, so components keep row and column identity in
their own Model and call the behavior's pure operations from update. Pointer
hit detection, scrolling, DOM focus, and virtualization stay in the component
or its Mounts.

Use `select`, `selectAll`, `selectRows`, `selectColumns`, `clear`, `extend`,
`press`, and `drag` for explicit selection changes. `applyKey` implements the
ui-sdk keyboard contract: Ctrl/Cmd+A selects every cell, Shift+Space expands
the active row or current rows across all columns, Ctrl/Cmd+Space expands the
active column or current columns across all rows, Shift+Arrow/Home/End extends
the end, and Escape clears an explicit range. Results carry the live-region
announcement as an `Option`.

`bounds` and `contains` decide inclusion; an absent explicit range falls back
to the active cell for copying, matching spreadsheet clipboard behavior.
`rangeEdges` reports the upstream `top right bottom left` edge order so views
can emit `data-range-edge`. `byCellRange(previous, current)` returns disjoint
rectangles for cells entering and leaving the selection. `cellsToText` and
`textToCells` implement the TSV clipboard boundary, including quoting, CRLF,
and embedded newlines.

Data Grid stores `CellRange.Model` beside its column-id focus state, converts
visible column ids to indexes at the boundary, clears numeric ranges when
column visibility changes, emits `data-selected`/`data-range-edge`, and copies
or pastes through `cellsToText`/`textToCells` in Tailwind, StyleX, and Pleat.
Data Table applies the same contiguous range rule to visible row keys with
Shift+click, while preserving key-based selection across filtering and
pagination because table rows are records rather than grid cells.
