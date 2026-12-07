import type { AccountMenuUser, AccountOrganization, AccountRoleGroup } from './account-menu.types';

/** Claims of an OpenID Connect ID or access token (only the ones this file reads are typed). */
export interface OidcClaims {
  name?: string;
  preferred_username?: string;
  given_name?: string;
  family_name?: string;
  email?: string;
  picture?: string;
  /** A plain list of roles (several providers use this name). */
  roles?: string[];
  /** Keycloak: realm roles. */
  realm_access?: { roles?: string[] };
  /** Keycloak: roles per client. */
  resource_access?: Record<string, { roles?: string[] } | undefined>;
  /** Keycloak organizations: `["acme"]` or `{ "acme": { … } }`. */
  organization?: string[] | Record<string, unknown>;
  [claim: string]: unknown;
}

export interface FromOidcClaimsOptions {
  /** Client whose roles get their own group (Keycloak `resource_access[clientId]`). */
  clientId?: string;
  /** Label of the realm / `roles` group. Default "Roles". */
  rolesLabel?: string;
  /** Label of the client roles group. Default: the client id. */
  clientRolesLabel?: string;
  /**
   * Roles left out of every group. Default: Keycloak's built-in
   * `offline_access`, `uma_authorization` and `default-roles-*`.
   */
  hideRoles?: (string | RegExp)[];
}

export interface AccountFromClaims {
  user: AccountMenuUser;
  roleGroups: AccountRoleGroup[];
  organizations: AccountOrganization[];
}

const BUILT_IN_ROLES: (string | RegExp)[] = ['offline_access', 'uma_authorization', /^default-roles-/];

/**
 * Decodes a JWT's payload without verifying it: only for showing what the
 * token says, never for access decisions. Returns null for anything that is
 * not a readable JWT.
 */
export function decodeJwt(token: string | null | undefined): OidcClaims | null {
  const payload = token?.split('.')[1];
  if (!payload) return null;
  try {
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as OidcClaims;
  } catch {
    return null;
  }
}

/**
 * The menu's `user`, `roleGroups` and `organizations` from OIDC claims.
 * Reads the standard profile claims, a plain `roles` list, and Keycloak's
 * `realm_access`, `resource_access` and `organization` when present.
 */
export function fromOidcClaims(
  claims: OidcClaims | null | undefined,
  options: FromOidcClaimsOptions = {},
): AccountFromClaims {
  const c = claims ?? {};
  const hidden = options.hideRoles ?? BUILT_IN_ROLES;
  const visible = (roles: unknown) =>
    (Array.isArray(roles) ? roles : [])
      .filter((r): r is string => typeof r === 'string')
      .filter((r) => !hidden.some((h) => (typeof h === 'string' ? h === r : h.test(r))))
      .sort((a, b) => a.localeCompare(b));

  const fullName = [c.given_name, c.family_name].filter(Boolean).join(' ');
  const user: AccountMenuUser = {
    name: c.name ?? (fullName || c.preferred_username || c.email || ''),
    email: c.email ?? null,
    avatarUrl: c.picture ?? null,
  };

  const roleGroups: AccountRoleGroup[] = [];
  const realm = visible([...(c.realm_access?.roles ?? []), ...(c.roles ?? [])]);
  roleGroups.push({ label: options.rolesLabel ?? 'Roles', roles: [...new Set(realm)] });
  if (options.clientId) {
    roleGroups.push({
      label: options.clientRolesLabel ?? options.clientId,
      roles: visible(c.resource_access?.[options.clientId]?.roles),
    });
  }

  const org = c.organization;
  const aliases = Array.isArray(org) ? org.filter((o) => typeof o === 'string') : org ? Object.keys(org) : [];
  const organizations = aliases.map((alias) => ({ id: alias, name: alias }));

  return { user, roleGroups, organizations };
}
