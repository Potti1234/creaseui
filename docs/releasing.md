# Publishing @creaseui/lint

Only `packages/lint` is released by this workflow. The root `creaseui` package
and vendored `@pleat/*` workspaces are ignored by Changesets, and the publish
script explicitly selects `@creaseui/lint`.

## First publication

1. Log in with `npm login`. Your account must have publishing access to the
   `creaseui` npm organization.
2. Run `npm run release:lint:check`, review the package contents with
   `npm pack --workspace=@creaseui/lint --dry-run`, then publish from the root:

   ```sh
   npm publish --workspace=@creaseui/lint --access public
   ```

   Complete npm's interactive authentication if prompted. The initial version
   is `0.1.0`. Local publication does not request CI provenance.

3. Push the repository setup to `Potti1234/creaseui` on `main`.
4. In the npm settings for `@creaseui/lint`, add a GitHub Actions trusted
   publisher with these exact values:

   | Field                | Value                      |
   | -------------------- | -------------------------- |
   | Organization or user | `Potti1234`                |
   | Repository           | `creaseui`                 |
   | Workflow filename    | `publish-lint.yml`         |
   | Environment name     | Leave empty                |
   | Allowed actions      | Allow direct `npm publish` |

   The filename is entered without `.github/workflows/`. No npm token secret
   is needed. A new trusted publisher must complete a successful publication
   within two days; configure it when the next version is ready.

5. In GitHub Settings → Actions → General, enable **Allow GitHub Actions to
   create and approve pull requests**.

See [npm's trusted publishing documentation](https://docs.npmjs.com/trusted-publishers/).

## Subsequent releases

1. For a lint package change, run `npm run changeset`, select `@creaseui/lint`,
   choose patch/minor/major and describe the user-visible change. Commit the
   generated `.changeset/*.md` file with the implementation.
2. After merging to `main`, the Publish lint package workflow opens or updates
   a **Version Packages** PR. This bumps the package version, writes its
   changelog, and refreshes `package-lock.json`.
   The same workflow verifies the lint package on pull requests, including its
   rendered audit fixtures and packed consumer installations.
3. Merge the version PR after CI passes. The workflow runs the package tests,
   generated documentation check, and packed-consumer checks before publishing.
   It publishes with OIDC and provenance, then creates a package tag and GitHub
   release. Stable versions use `latest`; prereleases use their named tag.

The existing Release verification workflow remains available for registry and
site releases. Lint releases use their own workflow and package versions.

## Checks and retries

- `npm run release:lint:check`: lint package tests, generated lint documentation,
  and clean consumer installations for all renderers.
- `npm run version-packages`: consume pending changesets locally and refresh
  the npm lockfile. Normally run by the version PR workflow.
- `npm run release:lint`: run checks, then publish only the lint workspace.
  This command publishes; use the check command when preparing a release.
- `npm run release:lint:publish -- --dry-run`: check the registry and preview
  publication without publishing or creating release tags.
- Re-run **Publish lint package** on `main` using Actions → Run workflow if
  publication failed. The publish script skips versions already on npm and
  fails on authentication or network errors rather than treating them as new
  versions.

## Site and registry releases

CI checks both npm lockfiles and runs the Effect UI tests, all three production
builds, the registry build, and the Chromium checks. For the same checks from
the repository root, use the Node version pinned in `.node-version` and run:

```sh
npm audit
npm --prefix effect-ui audit
npm ci
cd effect-ui
npm ci
npm test
npm run build
npm run registry:build
npx playwright install chromium
npm run test:browser
```

Open the built docs in Tailwind, StyleX, and Pleat to review light and dark
states and mobile layouts. Check that the release image serves the expected
registry JSON and that a fresh consumer can install it.

The **Release verification** workflow uses the same CI checks on `v*.*.*` tags
and uploads the three sites and generated registry JSON. Tag the verified
revision and use the root changelog for the release notes.

Run **Legacy Foldkit CI** and **Legacy shadcn upstream parity** from Actions
when preparing changes to the legacy site or registry.
