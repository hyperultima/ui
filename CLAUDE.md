# CLAUDE.md

## Project

`@hyperultima/ui`: Hyperultima's public Angular UI kit. It holds the Spartan UI helm components (as the Spartan CLI generates them) and the base theme, plus a showcase app listing every component. The repo is public: don't name or describe the apps that consume it, and don't change other repos from here.

## Layout (one Angular CLI workspace, one node_modules)

- `packages/ui`: the library, built by ng-packagr into `dist/ui`. One secondary entry point per component (`<name>/ng-package.json`, `<name>/src/index.ts`, `<name>/src/lib/*`); `src/index.ts` is an intentionally empty primary entry. `styles/theme.css` = Spartan preset import + base tokens (light / `.dark`) + `@source '..'` so consuming apps generate the components' Tailwind classes. `package.json` here is the published manifest (version, peerDependencies).
- Helm code is generated Spartan code (1.9.0, `nova` style): it is not linted or formatted (`.prettierignore`, ESLint ignores). Sibling imports use `@hyperultima/ui/<name>`, never `@spartan-ng/helm`.
- Five entry points are the kit's own, not Spartan's: `sign-in` (`HlmSignIn`: full-page sign-in screen for single sign-on: brand panel with square icon + name as text, headline, tagline, features and footnote on wide screens, one sign-in button with a loading state, projected content, links, theme toggle; `signIn` output), `action-button` (`button[hlmActionBtn]`: disabled with a circular progress icon while `loading`, then a drawn tick (only when a click on it started the request), then back; `confirm()` for actions without a request; icon on the left, also icon buttons), `data-table` (`HlmDataTable`: rows from column definitions on the helm table, cell / empty templates, skeleton rows while `data` is null, empty state, sortable headers, client or server paging, clickable or linked rows; Spartan's data table is a TanStack recipe, not a component), `account-menu` (`HlmAccountMenu`: avatar popup with user, organizations, roles tooltip, apps grid, links, optional theme switch (`theme` input, uses `HlmThemeService`), optional help link next to sign out (`helpLink`), sign out; data in, events out; plus `fromOidcClaims` / `decodeJwt` and `createLauncherSource` for the documented launcher API contract) and `theme-toggle` (`HlmThemeService` + `HlmThemeToggle`, `provideHlmTheme`; fade class `.hlm-theme-transition` in `styles/theme.css`). They follow the helm style (inline templates, `hlm-` selectors, sibling imports) and stay generic: no product names, URLs or provider-specific requirements. Their registry entries have `docs: false`; their API is documented in `packages/ui/README.md`. The showcase's own `ThemeService` wraps `HlmThemeService`.
- `apps/showcase`: Angular 22 standalone, zoneless (no zone.js), Tailwind v4. It compiles the library from source through the `@hyperultima/ui/*` paths in the root `tsconfig.json`, and imports the theme from source.
  - `common/registry/registry.ts`: `COMPONENTS` (slug = folder = Spartan docs slug, category, description, `imports`, `brain`, lazy `demos`). The single source for the dashboard, sidebar and detail pages.
  - `demos/<slug>.demo.ts`: each example keeps its template in a `const`, used as both `template` and the displayed `code` (no drift). `script` shows extra TypeScript (e.g. `toast()`).
  - `components/{overview,component-detail,getting-started,code-block}`, `common/services/theme`.
- `tests/consumer` + `scripts/consumer-test.mjs` (`pnpm test:consumer`, after `pnpm build`): packs `dist/ui`, installs the tarball into the fixture app in a temp folder outside the repo with only the declared peers (strict, `hoist: false`), imports every entry point, builds, checks the CSS and runs its spec. Catches undeclared peers, broken exports and theme/`@source` problems the showcase (compiled from source) can't.
- `scripts/check-entrypoints.mjs` (`pnpm check [--fix]`): every component folder has `ng-package.json`, a path alias and a registry entry.
- `.github/`: `CODEOWNERS` (`@hyperultima` reviews everything), `pull_request_template.md`, `ISSUE_TEMPLATE/` (bug, feature forms; blank issues off, Spartan links), `dependabot.yml` (weekly into `development`, `build(deps)` / `ci(deps)` titles; ignores `@spartan-ng/*` and Angular/TypeScript majors: upgrade those by hand) and `workflows/ci.yml` (`pr-title`: title of PRs into `development`; `commits`: every commit pushed to `development` or in a PR into `master`; `release-pr`: PRs into `master` must be the repo owner's, from `development`; `ci`: check, format, lint, test, build library + showcase, consumer install test) and `workflows/pages.yml` (showcase → GitHub Pages at https://hyperultima.github.io/ui/ on push to `master`, base href `/ui/`, `404.html` for deep links) and `workflows/release.yml` (on push to `master`: CI, next version from commits, publish, tag, GitHub release).
- `CONTRIBUTING.md` (branch flow, commit types, pre-PR commands), `SECURITY.md` (GitHub private vulnerability reporting), `.nvmrc` (24).
- `.devcontainer/` (Node 24, node_modules + Angular cache in volumes, Claude Code mounts; forwards 4400) and `.vscode/` (showcase serve + Chrome, build/package/check/lint/test tasks).

## Commands (pnpm only, from the root)

`pnpm dev` (showcase :4400) · `pnpm build` (package → `dist/ui`) · `pnpm run package` (tarball; `pnpm pack` is pnpm's own command) · `pnpm check` · `pnpm lint` · `pnpm format` / `pnpm format:check` · `pnpm version:next` · `pnpm test` · `pnpm test:consumer` · `pnpm spartan:add` (Spartan CLI writes into `packages/ui`, then run `pnpm check --fix`).

## Rules

- Adding a component: `pnpm spartan:add` → `pnpm check --fix` → registry entry + demo → `pnpm check && pnpm build && pnpm test && pnpm test:consumer`. Don't edit the version: it is `0.0.0-development` in the repo and set from Conventional Commits at release (`scripts/version.mjs`).
- The brain peer range (`packages/ui/package.json`, `^1.9.0`) must cover every brain version the helm code is known to work with: 1.9 (Lanyard) and 1.11 (the other apps). The root `package.json` pins the newest one (`@spartan-ng/brain` and `@spartan-ng/cli` in step), so the showcase and tests run against it. Raise the range's floor only when the helm code needs a newer brain.
- Peer dependencies: anything the helm code imports (Angular, CDK, brain, ng-icons, cva, clsx, tailwind-merge, tailwindcss, tw-animate-css) is a peer, never a dependency (only `tslib` is).
- Showcase conventions: `components/<name>/<name>.component.{ts,html}`, app-wide services in `common/services/<name>/`, use `hlm` components rather than hand-rolled UI, doc comment on every function / class, Prettier (single quotes, width 100).
- Link to Spartan docs as `https://www.spartan.ng/components/<slug>` (all current slugs exist there); don't invent anchors.
- Branches: work gathers on `development` (feature PRs squash-merged, so their title is the commit; direct commits allowed) and is released by a `development` → `master` PR, opened by the repo owner only (`release-pr` check), merged with a **merge commit**, never squash. Every commit message is a Conventional Commit.
- Distribution: public on npmjs.com (`@hyperultima` org, MIT, `publishConfig` in `packages/ui/package.json`); published only by `.github/workflows/release.yml` when a PR merges into `master`, versioned from the Conventional Commits since the last `v*` tag (feat → minor, fix/perf/revert → patch, `!`/BREAKING CHANGE → major, minor below 1.0). Never run `npm publish` or `npm login`.

## README

- The README has a table of every service the project runs and the address it listens on (`| Service | Address |`, with the login where there is one): the frontend, backend and API docs, Keycloak, Postgres, pgAdmin, Redis, the mail / SMS / WhatsApp catchers, the Notification Engine and any other container. For a production-only or library repo, list what it serves and where. Update the table in the same change that adds, removes or moves a service or port.

## Commits

- **Don't commit by default.** Leave changes uncommitted in the working tree so the owner can review them first. When the work is done, list the changed files and propose the commit message. Commit only when the owner asks; that request covers only the changes it names.
- Every commit message is a Conventional Commit chosen from the actual changes: `type(scope): summary`. `type` is one of `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `build`, `ci`, `chore`, `style` or `revert`. `scope` is the area changed (e.g. `frontend`, `backend`, a module name). Mark a breaking change with `!` and a `BREAKING CHANGE:` footer. Split unrelated changes into separate commits.
- Never add a `Co-Authored-By: Claude` trailer or any other AI attribution to commit messages or pull request descriptions.
