import type { AccountApp, AccountAppsSort } from './account-menu.types';

/**
 * Up to two letters for an avatar: "Asha Mehta" → "AM", "asha" → "A".
 * Falls back to the email's first letter, then "?".
 */
export function initialsOf(name: string | null | undefined, email?: string | null): string {
  const words = (name ?? '').trim().split(/\s+/).filter(Boolean);
  const letters =
    words.length > 1 ? words[0][0] + words[words.length - 1][0] : (words[0] ?? email ?? '')[0];
  return (letters || '?').toUpperCase();
}

/** Favourites first, then the most recently used; otherwise keeps the given order. */
export function byUsage(a: AccountApp, b: AccountApp): number {
  return (
    Number(!!b.favorite) - Number(!!a.favorite) ||
    (b.lastUsedAt ?? '').localeCompare(a.lastUsedAt ?? '')
  );
}

/** A sorted copy of `apps` (the input is never changed). */
export function sortApps(apps: readonly AccountApp[], sort: AccountAppsSort): AccountApp[] {
  if (sort === 'none') return [...apps];
  return [...apps].sort(sort === 'usage' ? byUsage : sort);
}
