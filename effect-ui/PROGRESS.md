# Effect UI migration progress

Updated 2026-11-30 on `codex/effect-ui-port`. The port uses Effect 4.1.5 and pins `@effect/ui` and `@effect/ui-kit` to snapshot `5ea1d77`.

## Components

All 125 components in the Foldkit installable catalog have Effect UI registry entries for both styled components and standalone behaviors. The registry supports Tailwind, StyleX, and Pleat. The migration report counts 120 complete ports and five partial ports.

| Partial port | Remaining behavior                                                                                        |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| Data Table   | Value submenu with radio choices and the default floating bulk action bar                                 |
| Data Grid    | Insert above or below from the cell context menu and the sort toolbar panel                               |
| Input OTP    | Custom character patterns that permit whitespace. The pinned kit removes whitespace during normalization. |
| Number Input | Integer-only stepping with fractional bounds                                                              |
| Toast        | Per-notification placement with a shared visibility limit and independent lane timing                     |

Recent slices added selection and editing controls, charts and data views, calendar facets and editors, required Sheet dismissal, swipeable toast stacks, and Stepper transition sequencing. The [registry and local setup](README.md) describe how to install a component or behavior. Run `npm --prefix effect-ui run migration:status` to reproduce the counts.

## Documentation

The local docs preserve component paths and aliases and provide a searchable catalog. Strict browser validation passed for all 129 component pages and 875 preview cards in Tailwind, StyleX, and Pleat, including the Effect UI Fieldset page. The validator checks routes, example counts, section order, and runtime errors.

The November correctness pass restored Button Group menus and its Copilot form, fixed Escape ownership between the docs shell and component overlays, and corrected Command focus and result highlighting. It also restored styled form and date controls, Drawer and Sheet flows, table actions and paging, Message Scroller controls, and Sidebar navigation examples. Mobile Nav icon triggers and the titleless drawer now have accessible names.

Visual and interaction parity remains open across the catalog. Some code panels still show a generic sample shared by multiple variants. Data Table still uses the Effect UI bulk toolbar and native sorting and sizing controls.

### One-to-one docs migration plan

Use the existing Foldkit docs and their [authored component pages](../src/docs/components/pages) as the reference for layout, content, and behavior. Implement the pages and examples with the Effect UI runtime and the ported components.

1. Reproduce the docs shell and page templates, including typography, spacing, responsive navigation, sidebar, page outline, and next and previous links. Preserve component URLs, aliases, section anchors, section order, and preview and code layout.
2. Port every original example in its original order, including the hero and all variants. Match the sample content, dimensions, default state, and interactions. Update the implementation and displayed snippets to use the actual Effect UI APIs for Tailwind, StyleX, and Pleat.
3. Apply the same standard to Getting Started, Theming, Behavior guides, the tutorial, chart gallery, blocks, and lint documentation. Preserve authored explanations and examples, updating framework-specific instructions and API references where the port requires it.
4. Compare each page against the corresponding Foldkit page at desktop and mobile widths, in light and dark mode, for the same renderer. Check the layout and every example's default and interactive states, including keyboard and pointer behavior. Mark a page complete when the full page and all its examples match.

Open the [local Effect UI docs](http://127.0.0.1:5181/docs/components/button) or [component preview](http://127.0.0.1:5181/) after starting the local server from the [setup instructions](README.md).

## Verification

- TypeScript and the production builds passed for Tailwind, StyleX, and Pleat. Vite reports large shared catalog and MapLibre chunks.
- All 22 Effect UI tests passed. The suite covers state and rendering for controls, content, charts, data views, and Stepper timing.
- Targeted Chromium checks at desktop and mobile widths covered keyboard selection and focus, calendar and data editing, native multipart files, media overlays, sheet dismissal, and toast swipes. Stepper was checked in all three renderers.
- The Checkbox comparison checked geometry, styling, and keyboard toggling against the Foldkit reference. Browser smoke checks covered the docs catalog, mobile navigation, alias routing, Button, Accordion, and Getting Started. Catalog-wide visual and interaction parity remains open.

The [upstream findings](UPSTREAM.md) track reported defects, standalone reproductions, and adopted fixes. The [contribution workflow](CONTRIBUTING.md) describes how to share an isolated report and its tested fix.
