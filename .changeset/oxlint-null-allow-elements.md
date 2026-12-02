---
'@creaseui/lint': patch
---

Fix an Oxlint crash on destructured parameters without a type annotation (Oxlint's AST uses `null` where ESLint omits the field). Add an `allowElements` option to `no-raw-composition` and `no-raw-controls` so projects can let application views render approved semantic elements such as `main`, `section`, `h1` or `p` directly.
