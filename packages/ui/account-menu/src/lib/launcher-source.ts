import type { AccountApp } from './account-menu.types';

export interface LauncherSourceOptions {
  /** Base URL of the launcher API, e.g. `https://launcher.example.com/api`. The token is only ever sent here. */
  baseUrl: string;
  /** The user's bearer token, if the API needs one. */
  accessToken?: () => string | null | undefined | Promise<string | null | undefined>;
  /** Path of the list. Default `/applications`. */
  listPath?: string;
  /** Path that records a launch, or null to never record. Default `/applications/{id}/open`. */
  launchPath?: ((app: AccountApp) => string) | null;
  /** Maps one item of the list response to an app. Default: {@link mapLauncherApp}. */
  map?: (item: Record<string, unknown>) => AccountApp;
  /** fetch implementation (tests, SSR). Default: the global fetch. */
  fetch?: typeof fetch;
}

export interface LauncherSource {
  /** The user's apps. */
  list(): Promise<AccountApp[]>;
  /** Records a launch; never throws (a failed record must not block opening the app). */
  launch(app: AccountApp): Promise<void>;
}

const text = (v: unknown) => (typeof v === 'string' && v ? v : null);

/**
 * Default mapping for a launcher API item. Accepts camelCase or snake_case:
 * `id`, `name`, `url`, `description`, `iconUrl` / `icon_url` (or `imageUrl` /
 * `image_url`), `iconDarkUrl` / `icon_dark_url` (or `imageDarkUrl` / `image_dark_url`), `color`, `favorite`, `lastUsedAt` / `last_used_at` /
 * `last_opened_at`, `newTab` / `new_tab` / `open_in_new_tab`.
 */
export function mapLauncherApp(item: Record<string, unknown>): AccountApp {
  return {
    id: String(item['id']),
    name: String(item['name'] ?? ''),
    url: String(item['url'] ?? ''),
    description: text(item['description']),
    iconUrl:
      text(item['iconUrl']) ??
      text(item['icon_url']) ??
      text(item['imageUrl']) ??
      text(item['image_url']),
    iconDarkUrl:
      text(item['iconDarkUrl']) ??
      text(item['icon_dark_url']) ??
      text(item['imageDarkUrl']) ??
      text(item['image_dark_url']),
    color: text(item['color']),
    favorite: !!item['favorite'],
    lastUsedAt:
      text(item['lastUsedAt']) ?? text(item['last_used_at']) ?? text(item['last_opened_at']),
    newTab: !!(item['newTab'] ?? item['new_tab'] ?? item['open_in_new_tab']),
  };
}

/**
 * Reads the user's apps from a launcher API and records launches. See the
 * package README ("Launcher API") for the contract; `listPath`, `launchPath`
 * and `map` adapt it to another API.
 */
export function createLauncherSource(options: LauncherSourceOptions): LauncherSource {
  const base = options.baseUrl.replace(/\/+$/, '');
  const doFetch = options.fetch ?? ((input, init) => fetch(input, init));
  const map = options.map ?? mapLauncherApp;
  const launchPath =
    options.launchPath === undefined
      ? (app: AccountApp) => `/applications/${encodeURIComponent(app.id)}/open`
      : options.launchPath;

  /** Request headers with the bearer token, when there is one */
  const headers = async (): Promise<HeadersInit> => {
    const token = await options.accessToken?.();
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  return {
    async list() {
      const res = await doFetch(`${base}${options.listPath ?? '/applications'}`, {
        headers: await headers(),
        credentials: 'omit',
      });
      if (!res.ok) throw new Error(`Launcher API: ${res.status}`);
      const body = (await res.json()) as unknown;
      return Array.isArray(body) ? body.map((item) => map(item as Record<string, unknown>)) : [];
    },
    async launch(app) {
      if (!launchPath) return;
      try {
        await doFetch(`${base}${launchPath(app)}`, {
          method: 'POST',
          headers: await headers(),
          credentials: 'omit',
          keepalive: true,
        });
      } catch {
        // Usage tracking is best effort
      }
    },
  };
}
