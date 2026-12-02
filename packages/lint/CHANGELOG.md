# @creaseui/lint

## 0.2.1

### Patch Changes

- [`c693ce2`](https://github.com/Potti1234/creaseui/commit/c693ce2afdecaf5372bb7042aa846d27576ea1c9) Thanks [@Potti1234](https://github.com/Potti1234)! - Fix an Oxlint crash on destructured parameters without a type annotation (Oxlint's AST uses `null` where ESLint omits the field). Add an `allowElements` option to `no-raw-composition` and `no-raw-controls` so projects can let application views render approved semantic elements such as `main`, `section`, `h1` or `p` directly.

## 0.2.0

### Minor Changes

- [#123](https://github.com/Potti1234/creaseui/pull/123) [`9a16b66`](https://github.com/Potti1234/creaseui/commit/9a16b668596508febbb91ae5b3686fd679a9034f) Thanks [@Potti1234](https://github.com/Potti1234)! - Add Oxlint presets for Tailwind, StyleX, and Pleat, including the receipt-based CreaseUI policy. Run these syntax-based checks alongside Oxlint's tsgo-backed TypeScript rules. The ESLint preset continues to provide full type-aware CreaseUI checks. Recognize the Effect monorepo's `effect/ui` imports and infer builders passed directly to its component views.

## 0.1.1

### Patch Changes

- [`55bbab3`](https://github.com/Potti1234/creaseui/commit/55bbab363d24f515bede0292930b3576f0e0683a) Thanks [@Potti1234](https://github.com/Potti1234)! - Publish the lint package through GitHub Actions with npm provenance.
