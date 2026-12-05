<!--
Into development (squash-merged): the PR title becomes the commit, so it must be
a Conventional Commit; it decides the next release's version.
Release PR development -> master (repo owner only, merge commit): the title is free; every commit
in it must be a Conventional Commit (the `commits` check).
  feat: ...            -> minor
  fix: / perf: ...     -> patch
  feat!: ...           -> major (minor below 1.0.0); explain below
  docs: / chore: / ci: / refactor: / test: / build: / style: -> no release
Optional scope: feat(dialog): ...
-->

## What

<!-- What changes, and why. Link issues: Closes #123 -->

## How to check

<!-- Showcase page, steps, or screenshots for visual changes -->

## Breaking changes

<!-- None, or what breaks and how apps migrate. A breaking change needs `!` in the title. -->

None

## Checklist

- [ ] Into `development`: title is a Conventional Commit (`type(scope): summary`). Release into `master`: every commit is one, and merge with a merge commit
- [ ] `pnpm check && pnpm lint && pnpm test` pass
- [ ] `pnpm build && pnpm test:consumer` pass
- [ ] New component: registry entry and demo in the showcase
- [ ] Helm code stays generated Spartan code (no hand edits), or the reason is explained above
