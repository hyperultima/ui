/** The signed-in user shown in the menu header. */
export interface AccountMenuUser {
  name: string;
  email?: string | null;
  /** Profile picture; the initials are shown when it is missing or fails to load. */
  avatarUrl?: string | null;
  /** Overrides the initials worked out from the name (or email). */
  initials?: string | null;
}

/** A named list of roles, e.g. "Realm roles" or "Teams". Shown in the roles tooltip. */
export interface AccountRoleGroup {
  label: string;
  roles: string[];
}

/** An organization (workspace, tenant, team…) the user belongs to. */
export interface AccountOrganization {
  id: string;
  name: string;
}

/** An app in the menu's grid. */
export interface AccountApp {
  id: string;
  name: string;
  url: string;
  description?: string | null;
  /** Icon or logo image; without one (or when it fails) a coloured tile with the first letter is shown. */
  iconUrl?: string | null;
  /** Icon for dark mode (the theme's `.dark` class); `iconUrl` is used without it. */
  iconDarkUrl?: string | null;
  /** Tile colour behind the letter fallback (any CSS colour). */
  color?: string | null;
  favorite?: boolean;
  /** ISO date of the user's last launch, for the "usage" sort. */
  lastUsedAt?: string | null;
  /** Opens in a new tab. */
  newTab?: boolean;
}

/**
 * A link or action in the menu. Give `href` for a plain link, or `action`
 * for anything else (e.g. in-app navigation through the router); with both,
 * `action` wins.
 */
export interface AccountMenuLink {
  label: string;
  href?: string;
  /** Opens `href` in a new tab. */
  newTab?: boolean;
  action?: () => void;
  /** An ng-icons name; the icon must be provided by the app (`provideIcons`). */
  icon?: string;
}

/** Order of the apps grid: as given, favourites then most recently used, or a compare function. */
export type AccountAppsSort = 'none' | 'usage' | ((a: AccountApp, b: AccountApp) => number);

/** Every text the menu shows, for translation. */
export interface AccountMenuLabels {
  /** Accessible name of the trigger; `{name}` is replaced with the user's name. */
  trigger: string;
  roles: string;
  noRoles: string;
  noApps: string;
  favorite: string;
  signOut: string;
  /** Theme switch (`theme` input). */
  theme: string;
  system: string;
  light: string;
  dark: string;
  /** Heading of the version in the tooltip (`version` input). */
  version: string;
}

export const DEFAULT_ACCOUNT_MENU_LABELS: AccountMenuLabels = {
  trigger: 'Account: {name}',
  roles: 'Roles',
  noRoles: 'None',
  noApps: 'No apps yet.',
  favorite: 'Favourite',
  signOut: 'Sign out',
  theme: 'Theme',
  system: 'System',
  light: 'Light',
  dark: 'Dark',
  version: 'Version',
};
