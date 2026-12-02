# @creaseui/lint

## 0.2.2

### Patch Changes

- [`7e4bc6d`](https://github.com/Potti1234/creaseui/commit/7e4bc6d58391bce5541ad93e162eb395ebadbcee) Thanks [@Potti1234](https://github.com/Potti1234)! - Stop reporting a native builder that is passed directly as the `element` of a registered component rendering the same element, such as `Input(h, { element: h.input.attrs({ type: 'email' }) })`. `no-raw-controls` and `no-raw-composition` still report the builder when it is rendered on its own or handed to a component with a different contract.

## 0.2.1

### Patch Changes

- [`f74ee20`](https://github.com/Potti1234/creaseui/commit/f74ee20d5540a4ee8173b4f74a343158bc7aa2ae) Thanks [@Potti1234](https://github.com/Potti1234)! - Fix an Oxlint crash on destructured parameters without a type annotation (Oxlint's AST uses `null` where ESLint omits the field). Add an `allowElements` option to `no-raw-composition` and `no-raw-controls` so projects can let application views render approved semantic elements such as `main`, `section`, `h1` or `p` directly.

## 0.2.0

### Minor Changes

- [#123](https://github.com/Potti1234/creaseui/pull/123) [`9a16b66`](https://github.com/Potti1234/creaseui/commit/9a16b668596508febbb91ae5b3686fd679a9034f) Thanks [@Potti1234](https://github.com/Potti1234)! - Add Oxlint presets for Tailwind, StyleX, and Pleat, including the receipt-based CreaseUI policy. Run these syntax-based checks alongside Oxlint's tsgo-backed TypeScript rules. The ESLint preset continues to provide full type-aware CreaseUI checks. Recognize the Effect monorepo's `effect/ui` imports and infer builders passed directly to its component views.

## 0.1.1

### Patch Changes

- [`55bbab3`](https://github.com/Potti1234/creaseui/commit/55bbab363d24f515bede0292930b3576f0e0683a) Thanks [@Potti1234](https://github.com/Potti1234)! - Publish the lint package through GitHub Actions with npm provenance.
