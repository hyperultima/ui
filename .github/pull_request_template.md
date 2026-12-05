<!--
PR title: a Conventional Commit, it decides the release version.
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

- [ ] Title is a Conventional Commit (`type(scope): summary`)
- [ ] `pnpm check && pnpm lint && pnpm test` pass
- [ ] `pnpm build && pnpm test:consumer` pass
- [ ] New component: registry entry and demo in the showcase
- [ ] Helm code stays generated Spartan code (no hand edits), or the reason is explained above
