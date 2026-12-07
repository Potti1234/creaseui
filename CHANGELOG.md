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

### Fixed

- Horizontally scrollable documentation code blocks are keyboard focusable.
- Accessible file-input naming, disabled Select options, initial overlay focus,
  keyboard-readable code blocks, and documentation Sheet focus targets.
- Effect UI: `DateInput`, Data Grid and Data Table no longer mark the previous
  day as today east of UTC shortly after midnight (they took the UTC date).
  Without a `today` prop they use the browser's local date from the new
  `localToday` helper, and the `DateInput` view no longer reads the clock.

[Unreleased]: https://github.com/Potti1234/creaseui/compare/main...HEAD
