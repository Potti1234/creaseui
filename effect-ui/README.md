# CreaseUI for Effect UI

The [registry](registry.json) lists the installable components. The behaviors can be installed and composed independently. Tailwind, StyleX, and Pleat use the same Effect UI views and event contracts.

Run `npm --prefix effect-ui run migration:status` from the repository root to see which original catalog entries have an installable Effect UI component and standalone behavior. The report also lists known partial ports. Append `-- --check` to require full catalog coverage.

This package uses the published `effect@4.2.0`, which exports `effect/ui`, `effect/ui/html`, and `effect/ui/kit`. DevTools uses `@effect/ui-devtools@4.2.0`. Registry items declare `effect@^4.2.0`. The legacy Foldkit application uses its own Effect version and lockfile.

## Preview locally

From the repository root, run the install once and start the renderer you want to check.

```sh
npm --prefix effect-ui ci
npm --prefix effect-ui run dev -- --port 5181
npm --prefix effect-ui run dev:stylex -- --port 5182
npm --prefix effect-ui run dev:pleat -- --port 5183
```

`npm --prefix effect-ui run build` type-checks the package and builds all three previews. `npm --prefix effect-ui test` runs the port's rendering and behavior tests.

## Docker services

Run `docker compose build` from the repository root to build both images. Each service serves HTTP on container port 80. Route these hosts through the reverse proxy to the corresponding service and forward the original `Host` header.

| Renderer | `landing-page` (Effect UI) | `foldkit-legacy` (Foldkit)   |
| -------- | -------------------------- | ---------------------------- |
| Tailwind | `creaseui.com`             | `legacy.creaseui.com`        |
| StyleX   | `stylex.creaseui.com`      | `legacy-stylex.creaseui.com` |
| Pleat    | `pleat.creaseui.com`       | `legacy-pleat.creaseui.com`  |

The proxy terminates HTTPS. Configure DNS and certificates for the legacy hosts before routing traffic. Keep the two image digests tagged independently for rollback. The Effect UI image serves component registry JSON at `/.registry/{name}.json` on each Effect UI host.

## Install through the local registry

Build the registry with `npm --prefix effect-ui run registry:build`. With the Tailwind preview running, add this registry URL to the consumer's `components.json` under `registries`.

```json
"@crease-effect": "http://127.0.0.1:5181/.registry/{name}.json"
```

```sh
npx shadcn@latest add @crease-effect/effect-button @crease-effect/effect-dialog \
  @crease-effect/effect-combobox @crease-effect/effect-calendar \
  @crease-effect/effect-select @crease-effect/effect-popover \
  @crease-effect/effect-checkbox @crease-effect/effect-switch \
  @crease-effect/effect-tooltip @crease-effect/effect-tabs @crease-effect/effect-accordion \
  @crease-effect/effect-collapsible @crease-effect/effect-progress @crease-effect/effect-meter \
  @crease-effect/effect-separator @crease-effect/effect-toggle \
  @crease-effect/effect-input @crease-effect/effect-radio-group @crease-effect/effect-slider \
  @crease-effect/effect-field @crease-effect/effect-fieldset
npx shadcn@latest add @crease-effect/stylex-effect-components
npx shadcn@latest add @crease-effect/pleat-effect-components
```

The first command installs the Tailwind views. The other two install the corresponding renderer and its dependencies. Use the imports under your configured `ui` alias: `effect/ui/<component>`, `effect/stylex`, or `effect/pleat`. For a standalone behavior, append `-behavior` to the corresponding `effect-<component>` registry name.

StyleX consumers need their StyleX compiler enabled. Pleat consumers need a TypeScript and bundler alias from `@pleat/core` to the installed `lib/pleat/core/src/index.ts`, using their configured `lib` path. When server rendering Pleat views, prepend `Sheet.styleTag(rendered.html)` to the document head.

Select uses the kit's keyboard navigation, typeahead, disabled options, form integration, and multi-select. Pass `alignItemWithTrigger` in `props` for item-aligned placement. The styled view accepts grouping and item rendering callbacks. Popover exposes the kit's placement, collision, dismissal, and focus options. Pass `props: {}` for local disclosure or supply `open` and handle `RequestedOpen` and `RequestedClose` in the parent.

Checkbox and Switch render labels linked to the native button and optional descriptions. Pass `checked` in `props` and handle Checkbox's `Toggled` event or Switch's `onToggle` callback. The styled controls submit an empty string when unchecked by default, matching the Foldkit versions. Supply `uncheckedValue` to choose a different value.

Tooltip accepts a button or a native link with an `href` as its trigger. The behavior exposes the kit's hover delay, placement, and visibility options. It adds the text to the trigger's accessible description by default. Set `describesTrigger: false` for a tooltip that repeats the trigger's accessible name. [Effect UI link-trigger fix](https://github.com/Effect-TS/ui/pull/285)

Tabs takes the active `value` from the parent and emits `Selected`. The styled view activates on focus by default. Set `activateOnFocus: false` for manual activation. Effect UI keeps disabled tabs in the arrow-key focus order and prevents them from activating. Accordion can own its open values through `defaultValue` or accept `value` and emit `Toggled` to its parent. Its kit behavior also supports multiple open items and searchable closed panels via `hiddenUntilFound`.

Collapsible accepts `defaultOpen` for local state or `open` with a `Toggled` handler for controlled state. Progress accepts a numeric value or `null` for indeterminate progress. Supply a distinct `key` or `id` when rendering multiple progress bars in one parent. Toggle takes `pressed` and emits the next value through `onToggle`. Separator is decorative by default and exposes separator semantics with `decorative: false`.

Meter shows a measurement within a known range, such as storage or utilization, with the kit's `role="meter"` and its values. Use Progress for a task that moves toward done. Pass `thresholds` with `low`, `high` and `optimum` to rate the value as the native `<meter>` does: a level that is not the optimum gets the warning or destructive color, shows its text from `levelLabels` next to the value, and adds it to `aria-valuetext`, so color is never the only cue.

Bar Chart draws one series as SVG and needs no ECharts: install `effect-bar-chart`, or `effect-chart`, which re-exports it. Each bar is a list item named with its `name` (or `label`) and its value from `formatValue` or `valueText`. Set `interactive` and an `id` for one tab stop: the arrow keys, Home and End move between the bars, hover or focus shows the value in a tooltip, and Escape hides it. Pass `BarChartTable` as `accessibleAlternative` to add the data as a table, visually hidden beside the chart or shown in its place with `display: 'alternative'`. `max` sets the scale, `showScale` shows its upper end, and `height` gives the plot a fixed height.

Input binds `props.value` and sends edits through `onUpdate`. Supply a native `element` for attributes such as `type`, `name`, and `autocomplete`. Radio Group takes labeled items, emits `Picked`, and supports the kit's disabled and read-only states. Slider emits `Moved` and `Committed` for a number or an array of numbers. Give each range thumb a label with `thumbLabels`. The styled slider's `readOnly` mode keeps the value focusable and includes it in form submission.

Use `Field` to pair a control with its label, help, error, and validation state. In the `control` callback, decorate a single control with `field.control`. For a field with several controls, pass `group: true` and decorate each with `field.member`. `Fieldset` supplies the native legend and shares its disabled state with nested fields.

Combobox takes a single value or an array of values for multiple selection. Its `Picked` event reports the next selection and removable chips show selected items. Give an item a `group` string to display it under a labeled group. Number Input uses the kit's locale-aware formatting and emits edits through `Updated` and commits through `Committed`. Input OTP takes an Effect `Redacted<string>` and uses the kit's character validation and slot navigation.

The Calendar registry item also exports `RangeCalendar`. Both use date-only ISO strings and emit `Picked` when the selection is complete. Set `captionLayout: 'dropdown'` to show the browser's month and year picker, or use the previous and next month buttons. Set `weekNumbers` to show ISO week numbers.

Date Input and Date Time Input expose localized editing while keeping the date and time in ISO form values. Date Picker and Date Range Input close their calendar panels after selection. A Date Range Input can submit separate start and end names and offer named presets.

Input Group decorates native builders in its `control` callback. Give a decorative add-on `focusControlId` to forward a pointer press to the associated input. Number Input links its attached or detached Field Status through `aria-describedby`.

Hover Card uses the kit's Preview Card for links and a hover-enabled Popover for buttons. Give each Hover Card or Info Tip a stable `key` when rendering several in the same parent. File Input uses File Drop for the native picker and drag-and-drop, with optional size and count validation. Process the accepted File values at the application boundary.

Thumbnail and Lightbox name their controls in English unless you pass your own texts. Thumbnail takes `openLabel` and `removeLabel` as functions of the thumbnail's name, and `fallbackLabel` for a thumbnail without `label` or `alt`. Lightbox takes `closeLabel`, `previousLabel`, `nextLabel`, `zoomInLabel` and `zoomOutLabel`, `fallbackLabel` for the title of an item without `alt`, and `counterText(position, count)` for the counter that screen readers announce. The standalone Lightbox behavior takes the two zoom texts in `props`.

Input, picker and list building blocks show and announce English texts unless you pass your own. Each takes them as flat options ending in `Label` or `Text`; a text built from values is a function of one named object, so the application can pluralize, for example `slideLabel: ({ position, count }) => …`. Each file exports a `<Name>Labels` type that picks these options and `default<Name>Labels` with the English texts, so an application can translate them in one place. Texts made from the field's own label, such as `Clear {label}`, keep that default and take a plain string.

- Banner: `moreLabel`, `lessLabel`, `dismissLabel`.
- Breadcrumb: `ariaLabel`, `omittedLabel({ count })`, `moreLabel`.
- Carousel: `label`, `previousLabel`, `nextLabel`, `roleDescriptionLabel`, `slideRoleDescriptionLabel`, `slideLabel({ position, count })`, `statusText({ position, count })`.
- Code Block: `copyLabel`, `copiedLabel`, `copyFailedLabel`, `showCodeLabel`, `hideCodeLabel`, `codeLabel`.
- Color Picker: `triggerText`, `areaLabel`, `areaValueText({ saturation, brightness })` (also in the behavior's `props`), `eyeDropperLabel`, `hueLabel`, `alphaLabel`, `formatLabel`, `valueLabel`, `invalidText`, `presetsLabel`.
- Date Range Input: `clearLabel` and `calendarLabels`, as Date Input has them.
- File Input: `optionalLabel`, `requiredLabel`, `tooLargeText({ name, maxSize, limit })`, `tooManyText({ count })`; `validateFileLimits` takes the two error texts too.
- Input OTP: `characterLabel({ label, position, count })`.
- List Input: `optionalLabel`, `requiredLabel`, `itemLabel`, `reorderLabel` and `removeLabel` (each `({ item, position })`), `addLabel({ item })`, `instructionsText`, and the announcements `addedText`, `removedText`, `grabbedText`, `movedText`, `blockedText({ item, edge })`, `droppedText({ position, count })`, `cancelledText`.
- Log Stream: `startLabel`, `endLabel`, `newContentLabel`.
- Markdown: `citationLabel({ number, title })`, `codeBlockLabels`.
- Multi Selector: `optionalLabel`, `requiredLabel`, `clearLabel`, `searchLabel`, `selectedText({ count })`.
- Resizable: `resizeLabel({ position, label })`.
- Stat: `increaseLabel`, `decreaseLabel`, `noChangeLabel`.
- Stepper: `previousStepLabel`, `nextStepLabel`, `optionalLabel`.
- Timestamp: `copyLabel({ label })`, `copiedLabel`, `copyFailedLabel`, and `props.locale` for the formatted date and time.
- Token and Tokenizer: `removeLabel({ item })`; Tokenizer also `clearLabel`, `createLabel({ item })`, `optionalLabel`, `requiredLabel`.
- Transfer List: `clearLabel`, `addAllLabel`, `addLabel`, `removeLabel` and `reorderLabel` (each `({ item })`), `instructionsText`, and the announcements `addedText` and `removedText` (`({ item, count })`), `addedAllText` and `clearedText` (`({ count })`), `grabbedText`, `movedText` and `droppedText` (`({ position, count })`), `blockedText`, `cancelledText`.
- Tree List: `expandLabel`, `collapseLabel`, `dragLabel`, `instructionsText`, and the announcements `grabbedText`, `movedText`, `blockedText`, `droppedText`, `cancelledText`.

The behaviors of Color Picker, List Input, Transfer List, Tree List and File Input take the texts they announce in `props`; the `ui` building blocks pass the flat options through.

Wrap notification senders in Toast and use `$.send(ToastBehavior, message)` from their Effect UI updates. The kit owns dismissal, timeouts, focus, and live announcements. The provider supports six viewport positions.

The ten map registry items use the existing MapLibre styles, localization, layers, and overlays. The map mounts its worker and stylesheet on demand. It emits viewport, feature, and marker events through `toMessage` and releases the MapLibre instance when removed. The worker URL import uses Vite's `?worker&url` convention.

## Localizing texts

The components write their visible and screen reader texts in English unless you pass your own. Each text is a flat option ending in `Label` or `Text`. A text that contains a value is a function of a named argument, such as `selectRowLabel: ({ row }) => …` or `selectedCountText: ({ count }) => …`, so your application chooses the plural form. A component exports a `<Component>Labels` type with all of its texts and the English defaults as `default<Component>Labels`; translate them once and spread the object into every instance.

- Data Grid (`DataGridLabels`, `defaultDataGridLabels`) covers the toolbar and its panels, search and its match count, the cell editors with `numberErrorText({ min, max })`, row selection, the cell and column menus, the status after rejected files, and the date editor's calendar through `calendarLabels`. The behavior takes the menu texts and `filesRejectedText` in `props`.
- Data Table (`DataTableLabels`, `defaultDataTableLabels`) covers search, the faceted filters, the sort panel, column visibility, row selection and row actions, the footer with `selectedRowsText({ selected, total })` and `pageText({ page, pageCount })`, the delete confirmation with `deleteTitleText({ count })`, and the date filter's calendar through `calendarLabels`. `rowSelectionLabel(row)` still names a row from its data.
- Command (`CommandLabels`, `defaultCommandLabels`) takes `moreResultsText({ visible, total })` and the announced `resultCountText({ count })` next to `label`, `emptyContent` and `loadingContent`.
- EChart (`ChartLabels`, `defaultChartLabels`) takes `loadingText`, `emptyText` and `errorText`; `statusText` still replaces all three. Donut Chart takes `valueLabel({ percent, max })` for its name without `label`.

## Overriding classes

The Tailwind views combine their built-in classes with your `className`, and
with classes already on an `element` you pass, through `cn()` from the
`effect-cn` registry item. Like shadcn/ui's helper it uses tailwind-merge, so
the later class wins a conflict: `className: 'max-w-2xl'` replaces a Dialog
popup's `max-w-lg`, and `text-end` replaces a table head's `text-start`. The
StyleX and Pleat class names pass through unchanged. To replace a part's
styling entirely, pass a different `styles` argument.

Dialog, Alert Dialog, Drawer and Popover popups are drawn where they are
rendered in the DOM, so they reset text alignment, white space and font
weight that a table cell or heading would otherwise pass on. A popup that
should inherit them can set them again through `className`.

## Upstream reproduction

The [upstream findings](UPSTREAM.md) include the published issue, tested fix, snapshot SHAs, and standalone reproduction. The [contribution workflow](CONTRIBUTING.md) records how to report a finding and share the corresponding fix with Effect UI.

The [migration progress](PROGRESS.md) records catalog coverage, browser verification, the new docs routes, and the remaining parity work.
