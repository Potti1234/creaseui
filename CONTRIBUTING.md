# Contributing

Contributions should keep Foldkit's architecture and shadcn/ui's visual language
clearly separated: Foldkit defines behavior; the upstream shadcn component is the
styling and interaction reference.

## Workflow

1. Create a focused branch and identify the upstream shadcn/ui source and commit.
2. Find the closest Foldkit UI primitive or canonical Foldkit example before
   designing an API.
3. Scaffold a new primitive with `npm run component:create -- component-name`
   when applicable, then implement one coherent component or component family.
4. Add its real preview, component-specific examples, registry metadata, and a
   capability entry in `docs/component-roadmap.json`.
5. Add model tests plus Scene or browser tests for every stateful interaction.
6. Record intentional differences in `docs/component-parity.md`.
7. Run `npm run check:full`.
8. Verify keyboard, focus, accessible naming, light/dark tokens, and the relevant
   responsive states in a browser.

Keep commits small and dependency ordered. A foundation or utility should land
before the components that use it. Avoid mixing generated screenshots, broad
formatting, or unrelated refactors into a component commit.

## Formatting

Use Node.js 22.22.1 or newer and run `npm ci` after cloning. The install step
enables the Husky pre-commit hook, which runs Oxfmt through lint-staged on staged
files and keeps unstaged edits out of the commit.

- `npm run format` formats the repository.
- `npm run format -- src/stylex/switch.ts` formats a specific file.
- `npm run format:check` checks formatting without changing files.
- `npm run format:staged` runs the same formatter as the pre-commit hook.

Formatting uses two spaces, single quotes, no semicolons, LF line endings, and an
80-column target. The formatting check also runs as part of `npm run check` in CI.
Generated artifacts are excluded in `.oxfmtrc.json`; update them with their owning
generation commands. Import order, Tailwind class order, and embedded code
examples are preserved.

## Foldkit conventions

- Keep views and updates pure; describe effects through Foldkit commands and
  subscriptions.
- Use stateful Foldkit UI primitives as submodels and stateless helpers as direct
  view functions.
- Merge class fragments into one `h.Class` per element.
- Use the state attributes and class hooks exposed by Foldkit UI rather than
  copying Radix selectors verbatim.
- Preserve primitive-owned positioning styles.
- Respect the strict TypeScript settings in `tsconfig.json`. They match
  `@tsconfig/strictest`: besides `strict`, `exactOptionalPropertyTypes` and
  `noUncheckedIndexedAccess`, unused locals and parameters, implicit returns,
  switch fallthrough, unreachable code, unused labels, missing `override` and
  dot access to index signatures (`dataset['key']`, not `dataset.key`) are
  errors, and `verbatimModuleSyntax` requires `import type` for type-only
  imports.
- Do not assert types. ESLint rejects `as` (except `as const`), the non-null
  `!` and `@ts-…` comments in `src` and `packages`. Narrow instead: decode
  untrusted data with `Schema`, check DOM nodes with `instanceof`, and handle a
  missing array entry or map value explicitly. The documentation app
  (`src/docs`, `src/site`, `src/main.ts`), the demo blocks and the vendored
  `@pleat/core` still contain assertions; `npm run lint:type-safety` keeps
  their number from rising. Lower its `--max-warnings` ceiling when you remove
  some and never raise it.

Read [docs/architecture.md](docs/architecture.md) and the
[component authoring contract](docs/component-authoring.md) before porting an
interactive component.

## Required gates

- UI, docs layout, focus, keyboard, or responsive changes: `npm run test:browser`
- Registry, dependency, preset, icon, or target changes: `npm run registry:build`
  and `npm run test:registry`
- Generated docs, parity, or icon data: run the owning `*:generate` command and
  commit its inputs and outputs together
- Lint rules or component styling contracts: run `npm run test:lint-package`
  and `npm run lint:design-system`; lower the warning ceiling when warnings are
  removed and never raise it to admit new violations

Pull requests should complete the repository template and identify both the
upstream shadcn reference and the Foldkit primitive used. Security reports must
follow [`SECURITY.md`](SECURITY.md), not the public issue tracker. Release and
long-term maintenance rules live in [`docs/releasing.md`](docs/releasing.md) and
[`docs/maintenance.md`](docs/maintenance.md).

## Scope and naming

Use lowercase kebab-case filenames and keep the public name aligned with the
corresponding shadcn/ui component when the concepts match. When the Foldkit API
must differ, favor a clear Foldkit-native API and document the difference instead
of adding a React-shaped compatibility layer.
