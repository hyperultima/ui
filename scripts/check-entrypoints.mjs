#!/usr/bin/env node
/**
 * Keeps the package, its path aliases and the showcase in step. For every
 * component folder in packages/ui (one with src/index.ts) it checks:
 *   - packages/ui/<name>/ng-package.json exists (ng-packagr entry point)
 *   - tsconfig.json maps @hyperultima/ui/<name>
 *   - the showcase registry lists it
 * and that the registry lists nothing that doesn't exist.
 *
 * `pnpm check --fix` writes missing ng-package.json files and path aliases,
 * which the Spartan CLI (`pnpm spartan:add`) doesn't create. Registry entries
 * need a description and demos, so those are only reported.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const ui = join(root, 'packages/ui');
const fix = process.argv.includes('--fix');
const problems = [];

const entries = readdirSync(ui, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(ui, d.name, 'src/index.ts')))
  .map((d) => d.name)
  .filter((name) => name !== 'src')
  .sort();

// ng-packagr secondary entry points
for (const name of entries) {
  const file = join(ui, name, 'ng-package.json');
  if (existsSync(file)) continue;
  if (fix) {
    const json = {
      $schema: '../../../node_modules/ng-packagr/ng-package.schema.json',
      lib: { entryFile: 'src/index.ts' },
    };
    writeFileSync(file, JSON.stringify(json, null, 2) + '\n');
    console.log(`fixed: wrote packages/ui/${name}/ng-package.json`);
  } else problems.push(`packages/ui/${name}/ng-package.json is missing`);
}

// Path aliases (the showcase compiles the package from source through these)
const tsconfigPath = join(root, 'tsconfig.json');
const tsconfig = JSON.parse(readFileSync(tsconfigPath, 'utf8'));
const paths = tsconfig.compilerOptions.paths;
let pathsChanged = false;
for (const name of entries) {
  const alias = `@hyperultima/ui/${name}`;
  if (paths[alias]) continue;
  if (fix) {
    paths[alias] = [`./packages/ui/${name}/src/index.ts`];
    pathsChanged = true;
    console.log(`fixed: added path alias ${alias}`);
  } else problems.push(`tsconfig.json has no path for ${alias}`);
}
if (pathsChanged) {
  // Keep the aliases sorted so diffs stay small
  tsconfig.compilerOptions.paths = Object.fromEntries(
    Object.entries(paths).sort(([a], [b]) => a.localeCompare(b)),
  );
  writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2) + '\n');
}

// Showcase registry
const registry = readFileSync(
  join(root, 'apps/showcase/src/app/common/registry/registry.ts'),
  'utf8',
);
const listed = new Set([...registry.matchAll(/slug: '([^']+)'/g)].map((m) => m[1]));
for (const name of entries) {
  if (!listed.has(name))
    problems.push(`registry.ts has no entry for "${name}" (add it to COMPONENTS)`);
}
for (const slug of listed) {
  if (!entries.includes(slug))
    problems.push(`registry.ts lists "${slug}" but packages/ui/${slug} doesn't exist`);
}

if (problems.length) {
  console.error(problems.map((p) => `✘ ${p}`).join('\n'));
  if (!fix)
    console.error(
      '\nRun `pnpm check --fix` to write the missing ng-package.json files and aliases.',
    );
  process.exit(1);
}
console.log(
  `✔ ${entries.length} entry points: ng-package.json, path aliases and showcase registry in step`,
);
