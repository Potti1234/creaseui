# Effect UI problems found during the docs migration

- `Link`'s `tooltip` option mounts a `Tooltip` child internally. Rendering multiple tooltip links in one parent view fails with “two children at CreaseTooltip[]” because the consumer cannot key those internal tooltip children. The docs currently work around this by placing each tooltip link inside its own keyed demo component.

- Effect HTML element builders frequently expose their environment parameter as `any` or infer it as `unknown` after ordinary composition, even for static content. Strict `View.Input<Msg, never>` example types therefore reject otherwise valid composed `Button`/`Icon` content unless helpers are explicitly typed with the docs message type.

- `Tooltip` trigger input is typed as a button or anchor element only. The Foldkit docs' disabled-button example uses a non-focusable `span` trigger so the explanation remains hoverable while the action is unavailable; the Effect API cannot express that trigger type directly, so the port currently uses a disabled button approximation.

- `DropdownMenu`'s backdrop is rendered as a manual popover. Because the styled wrapper originally gave it no background class, the browser's popover user-agent background painted the whole page white while a menu was open. The branch now overrides it with `bg-transparent`.

- `DropdownMenu`'s styled menu composition diverged from the Foldkit/shadcn reference in several details: minimum width, group-label size/color, missing separators between groups, check/radio indicator structure, label wrapping, shortcut tracking, and disabled/icon CSS. The branch aligns those styles and item composition with the reference implementation.

- `DropdownMenu` submenu triggers are consumer-provided elements. Unlike ordinary items, they do not automatically receive the standard menu-item data attributes or the trailing chevron, so the docs must remember to compose the chevron themselves and the rendered submenu trigger still lacks the same `data-slot` surface as ordinary items.

## Popover styled popup styling diverges from Foldkit

`effect-ui/src/ui/popover.ts` originally added `grid`, `gap-2`, `text-sm`, sizing clamps, and scrolling behavior that the Foldkit/shadcn-style popover does not have. That compressed custom content and changed inherited heading text from 16px to 14px. The branch now aligns the styled popup classes with the Foldkit implementation.

## Select styled trigger, popup, and item styling diverge from Foldkit

`effect-ui/src/ui/select.ts` originally used fixed-height/background trigger classes, allowed the popup to size itself independently of the trigger anchor, and used flatter menu-item padding. This made the same docs fixture render a 384px trigger/popup where Foldkit renders the shrink-to-fit 129px control. The branch now aligns the styled trigger, popup width, and option padding with the Foldkit implementation, although the inner option DOM still differs because the Effect kit exposes item parts differently.

## Tabs styled sizing diverges from Foldkit

`effect-ui/src/ui/tabs.ts` originally used a larger root gap, 4px list padding, always-on trigger gaps, fixed minimum-height triggers, and text underline styling for the line variant. This made the basic demo 214px high with a 327px tab list where Foldkit renders 206px and 313px. The branch now aligns the styled root/list/trigger sizing and line indicator treatment with the Foldkit implementation while retaining the kit's `data-active` state attribute.

## Tree List styled row metrics diverge from Foldkit

`effect-ui/src/ui/tree-list.ts` originally used 6px row padding, minimum-height rows, 24px toggle glyphs, extra action padding, and no per-row gap. The same project-file tree rendered 324px high with labels shifted 8px to the right versus Foldkit's 342px tree. The branch now aligns row padding, vertical pitch, toggle/spacer geometry, and horizontal label position with the Foldkit implementation, although Effect still uses nested button/anchor controls where Foldkit makes the row itself clickable.

## Navigation Menu disclosure is not a real Popover

`effect-ui/src/ui/navigation-menu.ts` composes disclosure entries with `CollapsibleBehavior` inline inside the navigation list. The Foldkit version uses the real Popover child integration with overlay positioning, hover-and-press intent, animated transitions, content focus, and a chevron trigger. The docs port can reproduce the basic disclosure content and links, but not the exact interaction surface or positioning.

## Stepper geometry and collapse behavior diverge from Foldkit

`effect-ui/src/ui/stepper.ts` uses a different DOM structure (`stepper` root containing a `stepper-list`) and different horizontal/on-track geometry from the Foldkit primitive. Basic vertical rows now match the Foldkit 156px four-step fixture, but horizontal examples shrink to different intrinsic widths, on-track labels do not occupy the same vertical space, and compact-collapse behavior does not reproduce the Foldkit examples exactly. The docs port keeps the same fixture data and interactions but cannot yet be considered pixel-identical for horizontal steppers.

## Date Range Input status affordances are structurally incomplete

`effect-ui/src/ui/date-range-input.ts` now matches the Foldkit field, wrapper, trigger, and preset-panel geometry, but its public `status` API is only arbitrary message content. It does not expose the Foldkit status type or render the semantic status icon inside the input wrapper, and its calendar icon is decorative rather than a second working toggle button. Validation examples therefore match the message colors and layout but not the complete Foldkit DOM/interaction structure.

## Date Time Input is only a loose date-plus-time composition

`effect-ui/src/ui/date-time-input.ts` is a stateless wrapper that places separate `DateInput` and `TimeInput` controls in a two-column row. The Foldkit component is one combined date-time field with a calendar+time popover, adaptive bottom sheet behavior, integrated clear/status affordances, and a single committed value model. The docs port preserves the fixture values and time-option coverage, but the control structure, popover behavior, and validation presentation are substantially different.

## Grid spatial-focus and lasso behaviors are missing

The Foldkit grid documentation uses the `SpatialFocus` and `Lasso` headless behaviors for physical arrow-key navigation and pointer rectangle selection. `effect-ui/src/behaviors` has no corresponding implementations. The Effect docs currently reproduce the board/tile geometry and instructional copy statically, but arrow-key spatial movement, disabled-item skipping, drag selection, Shift-add, Escape-cancel, selection state, and live selection announcements are not yet ported.

## Dialog styled composition is still narrower than Foldkit

`effect-ui/src/ui/dialog.ts` now supports panel classes, a hideable close button, semantic slots, and an icon close button, but it still exposes only a trigger/title/description/content convenience shape. Foldkit's Dialog renderer exposes bound header, footer, close, close-button attribute, and initial-focus part composition. The Effect docs recreate the same visual footer and form examples manually inside `content`; they cannot yet reuse the same part-level composition API or mark footer buttons as dialog initial focus.

## Data Grid is structurally different from the Foldkit grid

`effect-ui/src/ui/data-grid.ts` still renders a native table rather than Foldkit's custom virtualized `div` grid. The docs now match the spreadsheet-like clipped frame, fixed column widths, row-number/selection cells, toolbar overflow placement, empty grid surface, Add row treatment, header column menus with ascending/descending/remove/hide actions, and a working direction toggle closely. Remaining differences are the underlying virtualized grid DOM, some exact focus/range/editor layering behavior, and detailed toolbar panel positioning/interactions. The Foldkit fixture's `text` icon is itself missing from the generated Lucide set; Effect now mirrors Foldkit's visible missing-icon fallback rather than resolving it to a different glyph.

## Empty composition is convenience-based rather than part-based

Foldkit's Empty renderer exposes explicit root children plus an `emptyContent` part, so actions and trailing links can occupy different structural positions. Effect's styled Empty historically wrapped every child in `empty-content`; the branch adds a `footer` escape hatch to match the docs, but the public API still does not expose the same part-level composition as Foldkit.

## Toast provider positioning and helpers are narrower than Foldkit

`effect-ui/src/ui/toast.ts` positions the whole provider viewport, while the Foldkit toast model stores a position on each toast. The Effect docs therefore render the Position example's controls but every toast appears in the provider's single bottom-end position. Effect also has no promise-toast helper that resolves a loading toast into success, and action callbacks cannot easily target dismissal from the child control that posted the toast. The docs currently show a static loading toast for Promise and omit the Basic example's visible Undo action.

## Calendar locale support is not a true alternate-calendar implementation

Effect `Calendar` accepts an Intl locale, so `fa-IR-u-ca-persian` localizes labels, but its month grid arithmetic remains Gregorian rather than implementing the Foldkit docs' Jalali conversion helpers. The Effect docs expose the same Persian example surface, but the dates are not a correct Jalali calendar. Cell sizing is also only adjustable through consumer CSS because the styled calendar does not expose Foldkit's cell-size token as a component option.

## Input Group addon composition is presentational only

Effect `InputGroup` exposes addon slots and control parts, but it has no built-in input-group button or menu composition beyond class helpers. The docs reproduce the Dropdown, Button, copy, password-toggle, favorite, and info-popover examples visually with static buttons; copy, favorite, password-toggle, file/search menus, and the security info popover now reproduce the tested Foldkit interactions, though the menu/popover composition remains manual rather than part-based.

## Combobox styled API lacks several documented composition hooks

Effect `Combobox` owns popup/draft state but exposes only plain item labels. It has no consumer item renderer for the Custom Items example's flag/name/continent rows, no invalid prop or aria-invalid styling hook, and no auto-highlight option. The Effect docs reproduce those examples with plain items and static appearance. Input Group composition is also manual because the styled combobox cannot yet render through the input-group control part without a nested wrapper.

- Color Picker's styled API only exposes swatch/button/input trigger variants and fixed panel composition; unlike Foldkit it does not expose composable area/channel/input/preset parts for custom arrangements or localization.
- Date Picker exposes only a single-date popover composite; Foldkit docs' true range picker, date-plus-time composition, and natural-language parsing require manual composition in Effect UI.
- Pointer Kind and Avoid Keyboard have no Effect UI behavior implementations; their docs examples cannot yet reproduce the live media-query/viewport behavior of the Foldkit versions.
- Connect has no Effect UI behavior implementation; keyboard/pointer connection examples are visual documentation placeholders rather than interactive port-connection drafts.
- Effect UI now has an ECharts lifecycle adapter used by the Chart docs, but synchronized interactive examples and some advanced option compositions are still approximated rather than full ports of the Foldkit examples.
- The landing page now reproduces the Foldkit section structure, comparison slider, theme controls, chart/map/getting-started/FAQ surfaces, and core interactions, showcase tab switching, live preview framing, and the state inspector interactions now work. Playground dialog, table sorting, and form validation now reproduce the tested interactions. The landing map uses the Effect UI map behavior with live OpenFreeMap tiles, controls, route, and keyboard-focusable markers. The command palette playground uses the Effect UI command behavior with filtering, keyboard selection, and selection state. The combobox playground uses the Effect UI combobox behavior with filtering, keyboard selection, and selection state. The landing chart is live and its period/series controls update the mounted chart.
- The tutorial overview and chapter articles now closely reproduce the Foldkit initial rendered content, typography, figures, screenshots, navigation, and vertical rhythm. These chapter pages are static serialized migrations: interactive essay widgets, live controls, state changes, copy actions, and canvas/SVG behavior remain unported. Effect UI still lacks public SVG element builders; serialized SVG figures and icons are injected through a mount instead, but dynamic SVG state transitions remain static snapshots.
- Chart gallery pages now mount live Apache ECharts instances in the correct full-width gallery shell. Area, bar, line, pie, radar, basic radial, and tooltip series/options now closely mirror the individual Foldkit card modules; interactive area range selection, bar/line series switching, and pie month selection now update the mounted charts; remaining gaps are a few specialized radial shapes and small chart-card visual details. Tooltip label/indicator/unit/advanced-total formatters now match the Foldkit implementations.
- Blocks now reproduces the Foldkit catalog row shell, initial rendered content, exact scroll geometry, category filtering, block metadata, iframe dimensions, `/blocks/sidebar` and `/blocks-stylex` aliases, and full-screen preview routes closely. The StyleX table playground route now reproduces the original initial page geometry and generated StyleX stylesheet. These pages remain serialized migrations. Blocks Code/Preview toggles, source-file tabs, copy-to-clipboard actions, copied-state feedback, reset timing, and desktop sidebar collapse/reopen controls, mobile sidebar open/close dialogs, sidebar documentation-version menus, and sidebar collapsible section state, checkout delivery-method totals, dashboard table row selection, dashboard table pagination, inbox mail filtering, and inbox thread selection, and card-grid filtering/search, and kanban keyboard column reordering, and checkout field state, and tablecn/tablecn-grid RTL switching now reproduce the tested Foldkit behavior for the serialized Tailwind sources; deeper preview-application behavior and the table playground's editing/control behavior remain unported. The source panel displays the Foldkit block files with the Effect UI Code Block component. File selection and clipboard copy use the same source text.
- Create now reproduces the Foldkit initial rendered content and exact desktop scroll geometry. Its Board/Blocks/Type/Palette canvas tabs, Auto/Light/Dark preview scheme, and Tokens/Themes/Color/Shape/Type/Motion panel tabs switch between exact serialized Foldkit states. Theme presets, style/icon-library selection, shape/hover/menu/easing options, picker popovers, shuffle, reset, registry JSON copying, preset-code/URL application, token scheme switching, token color overrides/reset, and color hex/canvas/hue editing now use the shared Foldkit preset encoding, color conversion, and CSS generation logic. Create preview inputs/selects/textareas, toggle groups, switches/checkboxes, FAQ tabs/accordion state, roller-shade presets, Kitchen scene lighting, receiving-method radios, slider keyboard/pointer controls, account/transaction menus, transfer/currency selects, color-format conversion/input parsing, payment-calendar selection/month navigation, and color-picker canvas/hue pointer dragging now reproduce the tested Foldkit interactions exactly or within one pixel. Color-picker thumb-position animation, remaining local popovers, and broader stateful canvas/content behavior remain unported. Static SVG snapshots can also freeze colors that were resolved at scrape time.
- Getting Started, Theming, Lint, and the behavior documentation now closely reproduce the Foldkit initial rendered content and text. Their interactive live examples remain static snapshots; Agent and History behaviors are still not implemented in Effect UI.

## Findings from the Buchungssystem consumer (December 2026)

These came up while using the registry in an application. Each entry says
whether it was fixed here and why.

- **Card parts only accepted arrays (fixed).** `title`, `description`,
  `header`, `action`, `content` and `footer` took `View.Children`, so
  `title({ children: ['Text'] })` was required. Slot-like options across the
  port (part `children`, `content`, `media`, `badge`, `endContent` and
  similar) now take `View.Input`, which also accepts a single string, builder
  or node. Arrays still work. Roots that also accept a parts function (Card,
  Table, Item, Message, Attachment, ButtonGroup) take an array, a string or
  the function: an element builder root such as `h.hr` is callable at
  runtime, so a bare builder cannot be told apart from a parts function.
  Components that inspect their children (AvatarGroup, Indicator,
  CircularProgress, ChatReasoning) keep `View.Children`.
- **`View.Children<Msg, R = any>` (no change needed in CreaseUI).** Every
  CreaseUI signature already passes an explicit `R`, a type parameter that
  defaults to `never`, so a plain child adds no requirement and a child that
  needs a service still surfaces it. `test/consumer-findings.test.ts` pins
  both. The `any` default itself is Effect UI's documented choice for
  generic constraints; application helpers should write
  `View.Children<Msg, never>` or use a generic `C extends View.Children<Msg>`.
- **Input `aria-invalid` typing (already fixed).** The `@effect/ui` port
  passed `element.elementAttrs['aria-invalid']` (a `string`) back into
  `attrs`, which `effect/ui` types as `AriaBoolean | 'grammar' | 'spelling'`.
  The monorepo migration replaced it with a conditional
  `{ 'aria-invalid': 'true' }`, so the element's own value stays untouched
  without a cast. A regression test covers invalid, preserved and absent
  values. Applications that copied the old file can drop their cast.
- **Button children and accessible name (added).** `Button` accepts
  `children` and `ariaLabel`, as the consumer's copy did, so icon-only
  buttons no longer need `element: h.button.attr('aria-label', …)`.
  Chaining `.children()` on the result keeps working. The consumer's other
  edits (a simplified Checkbox, Fieldset, Link with a `navigation` variant,
  NativeSelect with an `options` list, Input `attrs`/`onBlur`/`onChange`)
  are project-specific API reshapes and were not ported.
- **Hard-coded English accessible names (partly fixed).** Dialog now takes
  `closeLabel`, Lightbox `closeLabel`, NumberInput `clearLabel`, Combobox
  `triggerLabel`, TransferList `clearSearchLabel` and Calendar
  `weekNumberLabel`, all defaulting to the previous English text. Still
  fixed in English: ColorPicker (`Saturation and brightness`,
  `Pick color from screen`, `Color format`, `Color value`, `Color presets`),
  DataGrid (`Toggle direction`, `Search grid`, `Row selection`) and
  DataTable (`Add sort column`, `Select rows`, `Actions`, `Rows per page`).
  Those need a `labels` option each.
- **Missing registry dependencies (fixed).** `effect-dropdown-menu` and
  `effect-data-grid` import `./icon` without depending on `effect-icon`, and
  `effect-date-range-input` imports `../behaviors/icon` without
  `effect-icon-behavior`. A fresh `shadcn add` failed with “Cannot find
  module './icon'”. `test/registry-dependencies.test.ts` now checks that every
  relative import of a registry file is shipped by the item or one of its
  transitive `registryDependencies`, and that each dependency exists.
- **Dialogs inside a Sidebar inset were treated as nested (fixed in
  CreaseUI; the kit behavior is upstream).** `SidebarBehavior` composed the
  kit `Drawer` for its mobile panel with `p.child(Drawer, …)`. A headless
  child wraps the owner's whole view, so the inset and every page dialog
  rendered inside the drawer's internal `Dialog`. The kit `Dialog` decides
  nesting with `reads: { parent: { owner: 'self' } }`: any Dialog instance
  above it in the component tree, open or closed, inside its popup or not. A
  page dialog therefore got `data-nested`, lost its backdrop (`bg-black/50`)
  and joined the drawer's stack, although the Dialog documentation says only
  a dialog “drawn inside another one's popup” is nested. `SidebarBehavior` is
  now a shared-state owner without a child, and a separate reader,
  `SidebarDrawerBehavior`, wraps the kit `Drawer` and is drawn only where the
  mobile panel goes. It opens and closes the drawer with `$.send` to the
  sidebar. On mobile the inset header's toggle is the drawer's external
  trigger (`DialogTrigger` with the drawer's `id` as `popupId`), so a press
  on it is not an outside press and focus returns to it. The inset is never
  inside a Dialog and does not remount at the breakpoint.
  `test/sidebar.test.ts` checks that a dialog in the inset draws its backdrop
  without `data-nested`. The kit behavior itself is still present in Effect
  4.2.0: `node effect-ui/repros/dialog-inside-closed-drawer.mjs` draws an
  open `Dialog` beside a closed `Drawer`'s (undrawn) popup and prints
  `data-nested=true, backdrop=false`; with `--no-drawer` or `--not-nested` it
  prints `data-nested=false, backdrop=true`.
- **`crease-theme` installs `@fontsource-variable/inter` (kept, by design).**
  The theme sets `--font-sans` to
  `'Inter Variable', 'Inter', ui-sans-serif, system-ui, sans-serif` and imports the font so every renderer matches the
  reference design. Removing the import would silently change the typeface
  for anyone who re-adds the theme. A separate font item would still be
  pulled in through the theme's dependency, and an Inter-free copy of the
  theme would duplicate every token. `crease-theme` is also shared with the
  Foldkit, StyleX and Pleat registries. A project that wants the system font
  can delete the `@import '@fontsource-variable/inter'` line and the package
  after installing; the font stack then falls back to `system-ui`.
- **Conditional empty-object spreads for `aria-invalid` (fixed).** Textarea,
  NativeSelect and DateInput set `'aria-invalid'` directly. When `invalid` is
  unset they pass on the element's own value, narrowed to the allowed
  `AriaBoolean | 'grammar' | 'spelling'` values by a small guard, so a Field
  `control` part's `aria-invalid` survives and no cast is needed. Writing
  `undefined` instead would have removed it, because `attrs` drops attributes
  set to `undefined`.
- **Unused `type Side` in Sidebar and the widened Toast icon map (fixed).**
  The unused alias is gone, and Toast maps its types to icons with an
  exhaustive `iconFor` switch, as the consumer did, instead of a
  `Partial<Record<string, IconName>>` lookup.
- **`className` did not override conflicting built-in classes (fixed).** The
  Effect views joined classes with `Html.classNames` and `.class(a, b)`, so a
  consumer `max-w-2xl` on a Dialog popup or `text-end` on a table head could
  lose to `max-w-lg` or `text-start`, depending on CSS order. A new
  `effect-cn` registry item provides `cn()`, backed by tailwind-merge as in
  shadcn/ui, and every styled view combines built-in classes, `className` and
  the classes of a consumer-supplied `element` through it, so the override
  wins. The StyleX and Pleat class names are not Tailwind utilities and pass
  through unchanged. One existing class string changes under tailwind-merge:
  Markdown's inline code lists both `text-[inherit]` and `text-foreground`,
  and only the latter is kept when it is merged with an override.
- **Popups inherit text styles from where they are drawn (fixed).** Dialog,
  Alert Dialog, Drawer (and Sheet, which uses it) and Popover render their
  portal in place, in the browser's top layer, so a dialog opened from a
  table cell inherited `text-align: end` and `white-space: nowrap`. Their
  popups now set `text-start font-normal whitespace-normal`. The kit shows
  the portal as a manual popover in the top layer by design and never moves
  it in the DOM, so CSS inheritance from the drawing position remains.
- **Effect 4.2.0 replaces the `855acf5` snapshot.** `effect-ui/package.json`,
  its lockfile and every `effect-*` registry item now use the published
  `effect@^4.2.0` (DevTools `@effect/ui-devtools@^4.2.0`) instead of the
  pkg.pr.new snapshot. Type-check, tests and the registry build passed
  without source changes. Between the snapshot and 4.2.0, `effect/ui`
  dropped the `KeepAlive` view types and added bound children
  (`Component.child`, `childMany`, `Bound`, placers); the kit changed focus
  return and outside-press handling in Dialog, Drawer, Menu, Select, Toast
  and VirtualList. None of these are used by CreaseUI in a way that broke.
  The slider swap patch still applies to 4.2.0 and is still needed, so it is
  renamed to `patches/effect+4.2.0.patch`. The Foldkit application keeps its
  own `effect@4.0.0-rc.117`.
- **Out of scope here:** creaseui.com serving HTML for `/.registry/*.json`
  (deployment) and the move to the Effect monorepo (done in the previous
  commits).
