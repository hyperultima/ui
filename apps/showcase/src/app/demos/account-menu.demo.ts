import { Component, signal } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideArrowRight, lucideLifeBuoy, lucideSettings2, lucideUserCog } from '@ng-icons/lucide';
import {
  type AccountApp,
  type AccountMenuLink,
  fromOidcClaims,
  HlmAccountMenuImports,
} from '@hyperultima/ui/account-menu';
import { toast } from '@spartan-ng/brain/sonner';
import type { Demo } from '../common/registry/registry';

/** Sample apps: a picture icon, letter tiles, a favourite and recent use */
const SAMPLE_APPS: AccountApp[] = [
  { id: 'mail', name: 'Mail', url: '#', color: '#2563eb', lastUsedAt: '2026-01-04T10:00:00Z' },
  { id: 'calendar', name: 'Calendar', url: '#', color: '#16a34a', favorite: true },
  { id: 'docs', name: 'Docs', url: '#', color: '#9333ea', newTab: true },
  { id: 'billing', name: 'Billing', url: '#', color: '#ea580c' },
  { id: 'support', name: 'Support', url: '#', color: '#0891b2' },
  { id: 'reports', name: 'Reports', url: '#', color: '#db2777' },
  { id: 'storage', name: 'Storage', url: '#', color: '#65a30d' },
  { id: 'admin', name: 'Admin', url: '#', color: '#475569' },
  { id: 'status', name: 'Status', url: '#', color: '#ca8a04' },
  { id: 'chat', name: 'Chat', url: '#', color: '#4f46e5' },
];

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-account-menu
  [user]="{ name: 'Asha Mehta', email: 'asha@example.com' }"
  [organizations]="[{ id: 'acme', name: 'Acme' }, { id: 'globex', name: 'Globex' }]"
  [currentOrganization]="org()"
  organizationSwitchable
  theme
  version="1.4.0+abc1234"
  [roleGroups]="[
    { label: 'Roles', roles: ['editor', 'viewer', 'billing'] },
    { label: 'This app', roles: ['admin'] }
  ]"
  [apps]="apps()"
  [launch]="record"
  [accountLink]="{ label: 'Manage your account', href: '#', newTab: true, icon: 'lucideUserCog' }"
  [links]="links"
  [helpLink]="{ label: 'Help', href: '#', newTab: true, icon: 'lucideLifeBuoy' }"
  (opened)="load()"
  (organizationChange)="org.set($event)"
  (signOut)="signOut()"
/>
`;

const defaultScript = `
apps = signal<AccountApp[] | null>(null); // null = loading placeholders
org = signal('acme');
links: AccountMenuLink[] = [
  { label: 'See all apps', href: '/apps', icon: 'lucideArrowRight' },
  { label: 'Manage apps', action: () => router.navigate(['/admin']), icon: 'lucideSettings2' },
];

/** Opened: load (or refresh) the apps */
load() { api.apps().then((apps) => this.apps.set(apps)); }
/** Recorded before a same-tab app opens (waits up to 800 ms) */
record = (app: AccountApp) => api.recordLaunch(app.id);
`;

/** account-menu: Default example. */
@Component({
  imports: [HlmAccountMenuImports],
  providers: [provideIcons({ lucideArrowRight, lucideLifeBuoy, lucideSettings2, lucideUserCog })],
  template: defaultTemplate,
})
class AccountMenuDefaultDemo {
  readonly apps = signal<AccountApp[] | null>(null);
  readonly org = signal('acme');
  readonly links: AccountMenuLink[] = [
    { label: 'See all apps', href: '#', icon: 'lucideArrowRight' },
    { label: 'Manage apps', action: () => toast('Manage apps'), icon: 'lucideSettings2' },
  ];

  /** Shows the placeholders briefly, as a real request would */
  load(): void {
    setTimeout(() => this.apps.set(SAMPLE_APPS), 600);
  }

  /** Demo launch handler: the sample links don't go anywhere */
  readonly record = (app: AccountApp) => toast(`Opened ${app.name}`);

  /** Demo sign out. */
  signOut(): void {
    toast('Signed out');
  }
}

/** Template of the "From OIDC claims" example. */
const oidcTemplate = `
<hlm-account-menu
  [user]="account.user"
  [roleGroups]="account.roleGroups"
  [organizations]="account.organizations"
  (signOut)="signOut()"
/>
`;

const oidcScript = `
import { decodeJwt, fromOidcClaims } from '@hyperultima/ui/account-menu';

// Standard profile claims, a "roles" list, and Keycloak's realm_access,
// resource_access and organization claims when present
account = fromOidcClaims(decodeJwt(accessToken), {
  clientId: 'my-app',          // its roles get their own group
  clientRolesLabel: 'My app',
});
`;

/** account-menu: user, roles and organizations built from token claims. */
@Component({
  imports: [HlmAccountMenuImports],
  template: oidcTemplate,
})
class AccountMenuOidcDemo {
  readonly account = fromOidcClaims(
    {
      given_name: 'Ravi',
      family_name: 'Kumar',
      email: 'ravi@example.com',
      realm_access: { roles: ['default-roles-demo', 'offline_access', 'staff'] },
      resource_access: { 'my-app': { roles: ['admin'] } },
      organization: ['acme'],
    },
    { clientId: 'my-app', clientRolesLabel: 'My app' },
  );

  /** Demo sign out. */
  signOut(): void {
    toast('Signed out');
  }
}

export const demos: Demo[] = [
  {
    title: 'Default',
    component: AccountMenuDefaultDemo,
    code: defaultTemplate,
    script: defaultScript,
  },
  {
    title: 'From OIDC claims',
    component: AccountMenuOidcDemo,
    code: oidcTemplate,
    script: oidcScript,
  },
];
