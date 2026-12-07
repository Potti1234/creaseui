# Effect UI backlog

Known gaps of the Effect UI port against the Foldkit components, upstream
Effect UI issues, and deliberate decisions. Fixed items are removed; their
history is in the commits. Docs migration status lives in
[PROGRESS.md](PROGRESS.md), upstream reports in [UPSTREAM.md](UPSTREAM.md).

## Open gaps

- **Stepper geometry.** `ui/stepper.ts` uses a different DOM structure
  (`stepper` root with a `stepper-list`). Vertical rows match Foldkit, but
  horizontal and on-track layouts shrink to different widths and compact
  collapse does not reproduce the Foldkit examples.
- **Date Time Input is two controls.** `ui/date-time-input.ts` places a
  `DateInput` and a `TimeInput` side by side. Foldkit's control is one field
  with a calendar-and-time popover, a bottom sheet on small screens,
  integrated clear and status affordances, and a single committed value.
- **Grid SpatialFocus and Lasso are missing.** `behaviors` has no port of
  Foldkit's physical arrow-key navigation and pointer rectangle selection,
  so the Grid docs show the board geometry statically.
- **Data Grid is a native table.** Foldkit renders a virtualized `div` grid;
  the Effect port matches the visible frame, menus and editing, but not the
  DOM, some focus/range/editor layering, or toolbar panel positioning.
- **Toast position is per provider.** Foldkit stores a position on each
  toast; the Effect provider positions its whole viewport, so the Position
  example uses one provider per position.
- **Input Group menus are composed by hand.** Addon slots and control parts
  exist, but buttons, menus and popovers inside a group are composed
  manually rather than through group parts.
- **Color Picker parts.** The styled API exposes swatch, button and input
  trigger variants with a fixed panel; Foldkit's composable area, channel,
  input and preset parts (and their localization) are not exposed.
- **English accessible names.** ColorPicker (`Saturation and brightness`,
  `Pick color from screen`, `Color format`, `Color value`, `Color presets`),
  DataGrid (`Toggle direction`, `Search grid`, `Row selection`) and
  DataTable (`Add sort column`, `Select rows`, `Actions`, `Rows per page`)
  still need label options.
- **Avoid Keyboard on iOS.** The port relies on the kit's VirtualKeyboard
  coordinates instead of Foldkit's hidden fixed-position probe for iOS
  offsets. It is tested against kit outputs but not yet on a device.
- **Data Table date filters use the UTC day of a timestamp.** `getDate`
  returns milliseconds; the facet's bounds (`dateBounds` in
  `behaviors/data-table.ts`) and its first month (`initialDateMonth` in
  `ui/data-table.ts`) take `toISOString().slice(0, 10)`, so a row at 00:30
  in Berlin counts for the day before. Choosing the zone needs an API
  decision (local, a `timeZone` prop, or date-only values).
- **Combobox has no `dir` option.** The RTL docs example sets `dir="rtl"` on
  a wrapper; the popup does not get a direction of its own.
- **Type assertions in the docs.** The registry code and tests have none
  (the tests keep a `@ts-expect-error` type check and one invalid icon name
  from data). The docs app still has about 270, most of them `as never`
  around view helpers typed with `unknown` children (`grid`, `form`,
  `input`, `landing`, `galleries`, the menu pages), Option values from the
  root `src` in `main.ts`, and `as unknown as View.Input` where a component's
  requirements infer as `unknown` (`bubble`, `item`). `effect-ui` has no
  linter, so `consistent-type-assertions` cannot guard it yet.

## Upstream Effect UI issues

- **A Dialog below any other Dialog is nested.** The kit decides nesting
  with `reads: { parent: { owner: 'self' } }`: any Dialog instance above it
  in the component tree, open or closed, inside its popup or not, although
  the documentation says only a dialog drawn inside another one's popup is
  nested. A nested dialog gets `data-nested` and no backdrop. CreaseUI's
  Sidebar avoids it by keeping its mobile drawer out of the inset's tree.
  Repro: `node effect-ui/repros/dialog-inside-closed-drawer.mjs` (prints
  `data-nested=true, backdrop=false`; `--no-drawer` and `--not-nested` print
  the expected result). Still present in Effect 4.2.0.
- **Slider swap mode** still needs the local patch on 4.2.0; see
  [UPSTREAM.md](UPSTREAM.md).

## Decisions

- **`crease-theme` keeps `@fontsource-variable/inter`.** The theme sets
  `--font-sans` to `'Inter Variable', 'Inter', ui-sans-serif, system-ui,
sans-serif` and imports the font so every renderer matches the reference
  design. Removing the import would silently change the typeface for anyone
  who re-adds the theme, a separate font item would still come in through
  the theme's dependency, and an Inter-free copy would duplicate every
  token. A project that wants the system font can delete the import line
  and the package after installing.
- **`Tooltip` triggers are buttons or links.** Foldkit's disabled example
  uses a `span`; the Effect example uses a Button with
  `focusableWhenDisabled`, which keeps pointer events and focus.
- **Out of scope:** creaseui.com serving HTML for `/.registry/*.json` is a
  deployment issue.
