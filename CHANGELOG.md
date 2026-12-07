# Changelog

All notable changes to Crease UI are recorded here. The project follows
[Semantic Versioning](https://semver.org/) once a public release is tagged.

## Unreleased

### Added

- Composable MapLibre maps, controls, markers, popups, routes, arcs, GeoJSON,
  clustering, basemap palettes, and localization in Tailwind and StyleX.
- A first-class `crease` CLI with `init`, `add`, `diff`, `upgrade`, and `doctor`
  workflows.
- Foldkit Scene tests and Playwright desktop/mobile accessibility contracts.
- Automated upstream shadcn component-name parity checks.
- Complete 65-item Foldkit registry inventory and source-owned theme.
- Stable, runnable documentation examples and generated API discovery metadata.
- Browser accessibility, interaction, responsive, and visual smoke tests.
- Multidimensional parity contracts pinned to upstream shadcn/ui provenance.
- Compound Dialog and Sheet layout APIs.
- Installable Create presets with five Foldkit-native icon families.
- A publishable `@creaseui/lint` package with Foldkit-aware Tailwind and StyleX
  component contracts, strict constrained-composition rules, and a CI warning
  ratchet for existing examples.
- `attributes` on `input` and `textarea` for app attributes on the control
  element, `activateOnHover` on `dropdownMenu` for menus whose update runs on a
  server, and an `id` prop on `card`.

### Changed

- Active Tailwind sidebar links now carry `aria-current="page"`, like StyleX
  and Pleat.
- Application startup now receives the selected theme through Foldkit Flags.
- Route URLs are printed by Foldkit's bidirectional routers.
- The documentation application stores only the active route's page model.
- Documentation and landing claims now derive from repository facts.
- CI validates formatting, types, tests, builds, browser journeys, generated
  artifacts, and upstream parity drift.
- The root project compiles with every `@tsconfig/strictest` option:
  `noImplicitReturns`, `noPropertyAccessFromIndexSignature`, `noUnusedLocals`,
  `noUnusedParameters`, `noImplicitOverride`, `noFallthroughCasesInSwitch`,
  `allowUnreachableCode: false`, `allowUnusedLabels: false` and
  `verbatimModuleSyntax` join `strict`, `noUncheckedIndexedAccess` and
  `exactOptionalPropertyTypes`.
- ESLint rejects type assertions (`as`, except `as const`), non-null
  assertions and `@ts-…` comments in the registry skins, `src/lib` and the
  in-house packages. The documentation app, the demo blocks and the vendored
  `@pleat/core` are held by a warning ratchet, `npm run lint:type-safety`,
  which is part of `npm run check`.
- `DialogParts`, `SheetParts`, `StepperStep` and `TimerProps` drop their unused
  `Msg` type parameter in all three skins. Write `StepperStep`, not
  `StepperStep<Msg>`.
- The map runtime decodes its data attributes with `Schema` instead of
  asserting their shape. A malformed config falls back to the defaults, a
  malformed coordinate hides its overlay, and a malformed layer descriptor
  shows the map's error state. `decodeMapConfig`, `decodeMapCoordinate`,
  `decodeMapLocalization` and `decodeMapLayer` are exported from
  `src/lib/map-runtime.ts`.
- Data Table types its date-range and range-slider sub-models with their
  schemas instead of `Schema.Any`.
- Effect UI is type-checked with all options of `@tsconfig/strictest`. Its
  registry code no longer uses type assertions or non-null assertions:
  `definedProps` and `iconNames` narrow with type guards, map attributes are
  decoded with Schema, and fetched map styles and layers are checked before
  MapLibre sees them. `rowHeightIds` lists the Data Grid row heights.

### Fixed

- Horizontally scrollable documentation code blocks are keyboard focusable.
- Accessible file-input naming, disabled Select options, initial overlay focus,
  keyboard-readable code blocks, and documentation Sheet focus targets.
- Effect UI: `DateInput`, Data Grid and Data Table no longer mark the previous
  day as today east of UTC shortly after midnight (they took the UTC date).
  Without a `today` prop they use the browser's local date from the new
  `localToday` helper, and the `DateInput` view no longer reads the clock.

[Unreleased]: https://github.com/Potti1234/creaseui/compare/main...HEAD
