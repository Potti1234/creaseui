# Contributing a fix to Effect UI

Use the `Effect-TS/effect` issue tracker and a focused branch in a fork of
that monorepo. The UI runtime and kit now live under
`packages/effect/src/ui`. If GitHub limits PR creation, share the tested
commit and diff in the issue so maintainers can review it.
[Monorepo migration](https://github.com/Effect-TS/effect/pull/11180)

The monorepo's package manifest lists the development commands. Effect-TS's
contribution guide, code of conduct, and PR template apply.
[Effect development commands](https://github.com/Effect-TS/effect/blob/main/package.json) ·
[Effect-TS contribution guide](https://github.com/Effect-TS/.github/blob/main/CONTRIBUTING.md) ·
[PR template](https://github.com/Effect-TS/.github/blob/main/.github/PULL_REQUEST_TEMPLATE.md)

## Report the behavior

Write every upstream issue and follow-up so it stands on its own. Keep
CreaseUI's name, links, and project-specific details in the local findings
log. Use a minimal example made from Effect UI APIs and describe the impact
in terms of what any Effect UI consumer sees.

1. Search open and closed issues and PRs for the error text, API names, and
   symptom. Add a new repro or version result to an existing matching thread.
2. Reproduce on CreaseUI's pin and a recent upstream `main` snapshot. Use the
   smallest example that still fails and include a passing comparison when
   it helps locate the problem. Record exact package snapshots, the runtime
   or browser, the commands, and the expected and observed results.
3. Open one issue for each independently reproducible bug. Paste the repro
   or link to a standalone example. Describe the API or user-visible impact
   and say if you intend to send a fix. For an API
   decision, ask for direction in the issue before investing in a large patch.
   [GitHub issue guidance](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue) ·
   [Open Source Guides](https://opensource.guide/how-to-contribute/#how-to-submit-a-contribution)

The `.forward()` event-routing bug in [issue #274](https://github.com/Effect-TS/ui/issues/274)
reproduced with `@effect/ui` alone. The example isolates the core behavior
and also shows how it affected the kit's Button.
[Reproduction and passing comparison](UPSTREAM.md)

## Send the fix

1. Verify the credential used for GitHub operations with `GET /user`. It
   must identify `Potti1234`. Check `git var GIT_AUTHOR_IDENT` and
   `git var GIT_COMMITTER_IDENT` before committing for GitHub. Both emails
   must be `lukas.pottner@gmail.com`.
2. Start a focused branch in the monorepo fork from upstream `main`. Reuse
   the upstream tests and add a regression that fails before the fix. For
   the headless-part bug, use an `HtmlPlay` test that asserts the child
   updates and the parent stays mounted. Keep the patch and test in the same
   PR. [Creating a PR from a fork](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork)
3. Install with the checkout's `packageManager` version. Run the focused
   regression, `pnpm test-ui`, `pnpm check`, and `pnpm lint`. Add a changeset
   with `pnpm changeset` for a published package change.
   [Effect monorepo scripts](https://github.com/Effect-TS/effect/blob/main/package.json)
4. Open the PR against `Effect-TS/effect:main`. Fill the template with the change
   type, summary, and test results. Put `Fixes #123` in the PR body if merging
   it should close issue 123. Use a plain issue link for related work or for
   the downstream CreaseUI commit that adopts the fix. [Linking issues and PRs](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)
5. Leave **Allow edits by maintainers** enabled as Effect-TS requests. The
   guide says agents help triage and may amend or rebase PRs, while maintainers
   approve merges and closures. The template notes that a team member must
   review fork PRs before CI runs. Keep follow-up evidence in the existing
   thread and give maintainers time to review. [Effect-TS review workflow](https://github.com/Effect-TS/.github/blob/main/CONTRIBUTING.md#ai-assisted-triage-and-review) ·
   [PR template](https://github.com/Effect-TS/.github/blob/main/.github/PULL_REQUEST_TEMPLATE.md)

Keep the upstream repro and issue or PR links in the CreaseUI findings log.
When a fixed snapshot lands, update the snapshot pin in its own CreaseUI commit
and rerun the failing repro and the consumer checks before removing the local
workaround.
