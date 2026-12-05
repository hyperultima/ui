# @hyperultima/ui

Hyperultima's Angular UI kit: the [Spartan UI](https://www.spartan.ng) helm components and the base theme, published as one package, plus a showcase app that lists every component with live examples and links to the Spartan docs.

**Showcase:** https://hyperultima.github.io/ui/ (every component with live examples, deployed from `master`).

The helm code is what the Spartan CLI generates (Spartan 1.9.0, `nova` style), unchanged except for the import path (`@spartan-ng/helm/*` → `@hyperultima/ui/*`), so an app that generated its own copies can switch to this package.

## Layout

```
packages/ui/            the library (ng-packagr), one secondary entry point per component
  <component>/          ng-package.json + src/index.ts + src/lib/*  (Spartan layout)
  src/index.ts          empty primary entry point
  styles/theme.css      base tokens (light/dark) + Spartan preset + Tailwind @source
  package.json          the published manifest (name, version, peerDependencies)
apps/showcase/          the component dashboard (Angular 22, compiles packages/ui from source)
  src/app/common/registry/registry.ts   every entry point: category, description, demos
  src/app/demos/<component>.demo.ts     live examples; the template string is also the shown code
scripts/check-entrypoints.mjs           keeps package, path aliases and registry in step
```

It is one Angular CLI workspace (`angular.json` at the root, projects `ui` and `showcase`) with one `node_modules`. `tsconfig.json` maps `@hyperultima/ui/*` to the source, so the showcase always shows the current code.

## Develop

Contributing: see [CONTRIBUTING.md](CONTRIBUTING.md) (branch flow, commit messages, checks). Security reports: [SECURITY.md](SECURITY.md).

Open the folder in the dev container (VS Code: *Reopen in Container*), or use Node 24 and pnpm on the host.

| Command | What it does |
| --- | --- |
| `pnpm install` | install (pnpm only) |
| `pnpm dev` | showcase on http://localhost:4400 |
| `pnpm build` | build the package into `dist/ui` |
| `pnpm run package` | build and pack `dist/hyperultima-ui-<version>.tgz` |
| `pnpm check` | every entry point has `ng-package.json`, a path alias and a registry entry (`--fix` writes the first two) |
| `pnpm lint` / `pnpm test` | ESLint / Vitest for the showcase |
| `pnpm test:consumer` | after `pnpm build`: install the packed tarball into [`tests/consumer`](tests/consumer) outside the repo, build it and run its spec |
| `pnpm spartan:add` | add or regenerate Spartan components into `packages/ui` |

VS Code: *Showcase: Serve + Chrome* (F5) starts the showcase and opens Chrome; tasks cover build, package, check, lint and test.

## Add or update a component

1. `pnpm spartan:add` and pick the component. `components.json` points the Spartan CLI at `packages/ui` with the `@hyperultima/ui` alias, so it writes the component there and adds the path alias.
2. `pnpm check --fix` adds the `ng-package.json` the CLI doesn't create.
3. Add an entry to `COMPONENTS` in `apps/showcase/src/app/common/registry/registry.ts` and a demo in `apps/showcase/src/app/demos/<name>.demo.ts`. Keep the demo's template in a `const` and pass it as both `template` and `code`, so the code shown is the code that runs.
4. `pnpm check && pnpm build && pnpm test && pnpm test:consumer`, then commit as `feat: add <name>` on `development` (or a PR into it with that title).

Updating Spartan: bump `@spartan-ng/brain` and `@spartan-ng/cli` in the root `package.json` and the peer range in `packages/ui/package.json` together, regenerate with `pnpm spartan:add`, and check every page of the showcase.

## Use it in an app

The showcase's *Getting started* page has the full steps. In short:

```css
/* styles.css */
@import '@hyperultima/ui/styles/theme.css';
```

```ts
// app.config.ts
providers: [provideSpartanHlm()]; // from '@hyperultima/ui/utils'

// a component
import { HlmButtonImports } from '@hyperultima/ui/button';
```

## Distribution

Published publicly to npmjs.com as [`@hyperultima/ui`](https://www.npmjs.com/package/@hyperultima/ui) under the MIT license (`publishConfig` in `packages/ui/package.json`). The `@hyperultima` scope belongs to the `hyperultima` npm organization.

Releases are published by GitHub Actions only, never from a machine:

1. Work gathers on `development`: commit there directly, or squash-merge feature PRs into it (the PR title becomes the commit). Every commit message is a [Conventional Commit](https://www.conventionalcommits.org); CI checks them (`commits`, `pr-title`).
2. To release, the repo owner opens a PR from `development` into `master` (the `release-pr` check rejects anyone else's) and merge it with a **merge commit** (not squash: the commits on `development` must land unchanged, and the next release PR then shows only the new commits).
3. On merge, [`release.yml`](.github/workflows/release.yml) runs CI, then works out the version from the commits since the last `v*` tag ([`scripts/version.mjs`](scripts/version.mjs)):

   | Commits since the last release | Bump |
   | --- | --- |
   | any `!` (e.g. `feat!:`), or a `BREAKING CHANGE:` footer | major (minor while below 1.0.0) |
   | `feat:` | minor |
   | `fix:`, `perf:`, `revert:` | patch |
   | only `docs:`, `chore:`, `ci:`, `refactor:`, `test:`, `build:`, `style:` | no release |

   It builds, publishes to npm with provenance, tags `v<version>` and creates a GitHub release. Nothing is committed back: git tags are the version history, and `packages/ui/package.json` keeps the placeholder `0.0.0-development`. `pnpm version:next` shows what the next release would be.

npm auth: trusted publishing (npmjs.com → package settings → Trusted publisher → GitHub Actions, `hyperultima/ui`, workflow `release.yml`), or an `NPM_TOKEN` repository secret until that is set up.

Apps install it with `pnpm add @hyperultima/ui`; no token or `.npmrc` needed. To try a build without publishing, `pnpm run package` and `pnpm add ./path/to/hyperultima-ui-<version>.tgz`.
