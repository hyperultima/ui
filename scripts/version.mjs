#!/usr/bin/env node
/**
 * Versions @hyperultima/ui from Conventional Commits. Git tags (`v1.2.3`) are
 * the source of truth; packages/ui/package.json keeps a placeholder version
 * and the release workflow writes the real one into dist/ui at publish time.
 *
 *   node scripts/version.mjs next          next version, or nothing if no release is due
 *   node scripts/version.mjs lint "<msg>"  exit 1 unless <msg> is a Conventional Commit header
 *   node scripts/version.mjs lint-commits <from> <to>
 *                                          exit 1 unless every non-merge commit in from..to is one
 *   node scripts/version.mjs set <version> write <version> into dist/ui/package.json
 *
 * Bump rules, from the commits since the latest v* tag (merge commits skipped):
 *   `type!:` or a `BREAKING CHANGE:` footer  major (minor while below 1.0.0)
 *   feat                                     minor
 *   fix, perf, revert                        patch
 *   anything else (docs, chore, ci, ...)     no release
 * With no tag yet the base is 0.0.0, so the first `feat` releases 0.1.0.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');

export const TYPES = [
  'feat',
  'fix',
  'perf',
  'revert',
  'refactor',
  'docs',
  'style',
  'test',
  'build',
  'ci',
  'chore',
];
const HEADER = new RegExp(`^(${TYPES.join('|')})(\\([\\w./-]+\\))?(!)?: \\S.*$`);
const LEVELS = ['none', 'patch', 'minor', 'major'];

/** Runs git in the repo root and returns trimmed stdout. */
function git(...args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: 'pipe' }).trim();
}

/** The newest `vX.Y.Z` tag reachable from HEAD, or undefined if there is none. */
function latestTag() {
  try {
    return git('describe', '--tags', '--abbrev=0', '--match', 'v[0-9]*.[0-9]*.[0-9]*');
  } catch {
    return undefined;
  }
}

/** The bump one commit message asks for: 'none', 'patch', 'minor' or 'major'. */
export function bumpOf(message) {
  const [header = ''] = message.split('\n');
  const match = HEADER.exec(header.trim());
  if (/^BREAKING[ -]CHANGE: /m.test(message) || match?.[3]) return 'major';
  if (!match) return 'none';
  if (match[1] === 'feat') return 'minor';
  if (['fix', 'perf', 'revert'].includes(match[1])) return 'patch';
  return 'none';
}

/** Applies `level` to `version` (X.Y.Z); below 1.0.0 a major bump is a minor one. */
export function bump(version, level) {
  let [major, minor, patch] = version.split('.').map(Number);
  if (level === 'major' && major === 0) level = 'minor';
  if (level === 'major') return `${major + 1}.0.0`;
  if (level === 'minor') return `${major}.${minor + 1}.0`;
  if (level === 'patch') return `${major}.${minor}.${patch + 1}`;
  return version;
}

/** The next version from the commits since the latest tag, or undefined if none is due. */
function next() {
  const tag = latestTag();
  const range = tag ? [`${tag}..HEAD`] : ['HEAD'];
  const messages = git('log', '--no-merges', '--format=%B%x00', ...range)
    .split('\0')
    .map((m) => m.trim())
    .filter(Boolean);
  const level = messages
    .map(bumpOf)
    .reduce((a, b) => (LEVELS.indexOf(b) > LEVELS.indexOf(a) ? b : a), 'none');
  return level === 'none' ? undefined : bump(tag ? tag.slice(1) : '0.0.0', level);
}

/** Writes `version` into the built package manifest (dist/ui/package.json). */
function set(version) {
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`Not a version: ${version}`);
  const file = join(root, 'dist/ui/package.json');
  const manifest = JSON.parse(readFileSync(file, 'utf8'));
  manifest.version = version;
  writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
}

/** Non-merge commits in `from..to` whose header isn't a Conventional Commit, as `sha subject`. */
function badCommits(from, to) {
  const log = git('log', '--no-merges', '--format=%h%x09%s', `${from}..${to}`);
  return log
    .split('\n')
    .filter(Boolean)
    .map((line) => line.split('\t'))
    .filter(([, subject]) => !HEADER.test(subject.trim()))
    .map(([sha, subject]) => `${sha} ${subject}`);
}

/** CLI entry point; see the file comment for the commands. */
function main([command, arg, arg2]) {
  if (command === 'next') {
    const version = next();
    if (version) console.log(version);
  } else if (command === 'lint') {
    if (!HEADER.test((arg ?? '').trim())) {
      console.error(
        `Not a Conventional Commit header: "${arg}"\n` +
          `Expected <type>[(scope)][!]: <summary>, type one of ${TYPES.join(', ')}.`,
      );
      process.exit(1);
    }
  } else if (command === 'lint-commits') {
    const bad = badCommits(arg, arg2);
    if (bad.length) {
      console.error(
        `Commits that aren't Conventional Commits (reword them, e.g. git rebase -i):\n` +
          bad.map((c) => `  ${c}`).join('\n') +
          `\nExpected <type>[(scope)][!]: <summary>, type one of ${TYPES.join(', ')}.`,
      );
      process.exit(1);
    }
    console.log(`All commits in ${arg}..${arg2} are Conventional Commits.`);
  } else if (command === 'set') {
    set(arg);
  } else {
    console.error(
      'Usage: node scripts/version.mjs next | lint "<message>" | lint-commits <from> <to> | set <version>',
    );
    process.exit(2);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main(process.argv.slice(2));
