# @hyperultima/ui

Hyperultima's shared Angular UI kit: [Spartan UI](https://www.spartan.ng) helm components and the base theme. Each component is a secondary entry point, so an app only bundles what it imports. Browse them with live examples at https://hyperultima.github.io/ui/.

## Install

```sh
pnpm add @hyperultima/ui @spartan-ng/brain @angular/cdk @ng-icons/core @ng-icons/lucide \
  class-variance-authority clsx tailwind-merge
pnpm add -D tailwindcss @tailwindcss/postcss tw-animate-css
```

## Set up

```css
/* src/styles.css */
@layer theme, base, components, utilities;
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/preflight.css' layer(base);
@import 'tailwindcss/utilities.css';
@import '@hyperultima/ui/styles/theme.css';

/* App brand: override tokens after the import */
:root {
  --primary: oklch(0.546 0.245 262.881);
}
```

The theme also points Tailwind at this package (`@source`), so the components' classes are generated in your app. Dark mode: toggle the `dark` class on `<html>`.

```ts
// app.config.ts
import { provideSpartanHlm } from '@hyperultima/ui/utils';

export const appConfig: ApplicationConfig = {
  providers: [provideSpartanHlm()],
};
```

## Use

```ts
import { HlmButtonImports } from '@hyperultima/ui/button';

@Component({
  imports: [HlmButtonImports],
  template: `<button hlmBtn variant="outline">Save</button>`,
})
export class SaveComponent {}
```

Entry points: account-menu, accordion, action-button, autocomplete, avatar, badge, breadcrumb, button, calendar, card, checkbox, collapsible, context-menu, date-picker, dialog, dropdown-menu, empty, field, hover-card, input, input-group, label, pagination, popover, progress, radio-group, select, separator, sheet, sidebar, sign-in, skeleton, slider, sonner, spinner, switch, table, tabs, textarea, theme-toggle, toggle, toggle-group, tooltip, utils.

The APIs are Spartan's: see `https://www.spartan.ng/components/<name>`. Three entry points are this kit's own, documented below: `account-menu`, `action-button` and `theme-toggle`.

## Account menu

`<hlm-account-menu>` is an avatar button (initials, or the user's picture) with a popup: the user, their organizations, a roles tooltip, an apps grid, links and sign out. It only displays what you give it and reports what the user does, so it works with any identity provider and any source of apps.

```ts
import { HlmAccountMenuImports, type AccountApp } from '@hyperultima/ui/account-menu';
```

```html
<hlm-account-menu
  [user]="{ name: 'Asha Mehta', email: 'asha@example.com' }"
  [roleGroups]="[{ label: 'Roles', roles: ['editor'] }]"
  [organizations]="orgs"
  [currentOrganization]="orgId"
  organizationSwitchable
  [apps]="apps()"
  [launch]="recordLaunch"
  [accountLink]="{ label: 'Manage your account', href: accountUrl, newTab: true }"
  [links]="[{ label: 'See all apps', href: '/apps' }]"
  (opened)="loadApps()"
  (organizationChange)="switchOrg($event)"
  (signOut)="logout()"
/>
```

| Input | Type | Default | |
| --- | --- | --- | --- |
| `user` | `AccountMenuUser` | required | `name`, `email?`, `avatarUrl?`, `initials?` (otherwise from the name or email) |
| `roleGroups` | `AccountRoleGroup[]` | `[]` | Shown in the shield icon's tooltip; the icon is hidden when every group is empty |
| `organizations` | `AccountOrganization[]` | `[]` | Under the email: one badge (the current organization, else the first) and `+n` for the rest, listed on hover; clicking `+n` shows them all |
| `currentOrganization` | `string \| null` | `null` | Shown first; highlighted when switchable |
| `organizationSwitchable` | `boolean` | `false` | Badges become buttons emitting `organizationChange` (with more than one) |
| `apps` | `AccountApp[] \| null \| undefined` | `undefined` | `undefined` hides the grid, `null` shows loading placeholders, `[]` the empty text |
| `appsSort` | `'usage' \| 'none' \| (a, b) => number` | `'usage'` | `usage`: favourites, then most recently used |
| `columns` / `appsHeight` | `number` / CSS length | `3` / `14rem` | The grid keeps its height and scrolls |
| `launch` | `(app) => unknown` | `null` | Called on open (e.g. to record usage); same-tab apps wait for it up to 800 ms |
| `accountLink` | `AccountMenuLink \| null` | `null` | Prominent button under the user |
| `links` | `AccountMenuLink[]` | `[]` | Row under the grid. `href` for a link, `action` for anything else (router navigation) |
| `helpLink` | `AccountMenuLink \| null` | `null` | Help / support link on the left of the Sign out row (e.g. a help desk's new-request page, `newTab: true`) |
| `version` | `string \| null` | `null` | Version of the running app (e.g. `1.4.0+abc1234`), shown under a "Version" heading (label `version`) in the roles tooltip of the shield icon; the icon also shows when there are no roles |
| `labels` | `Partial<AccountMenuLabels>` | English | Every text, for translation |
| `align` | `'start' \| 'center' \| 'end'` | `'end'` | Popup alignment |
| `theme` | `boolean` | `false` | Light / dark / system switch above sign out (the kit's `HlmThemeService`), so the top bar needs no separate theme toggle |

Outputs: `opened` (load or refresh `apps` here), `organizationChange` (organization id), `signOut`. Anything inside the element is projected above Sign out; give each projected row `flex h-10 items-center border-t px-4` so it matches the links, theme and Sign out rows (all 40 px). Custom app icons: `<ng-template hlmAccountMenuAppIcon let-app>…</ng-template>`; without one, `iconUrl` is shown as an image (`iconDarkUrl` instead under the `.dark` class, when set), else a tile with the first letter on `color`. Icons named in `links` and `helpLink` must be provided by your app (`provideIcons`). Add `provideSpartanHlm()` so toasts stay above the popup.

### From OIDC claims

```ts
import { decodeJwt, fromOidcClaims } from '@hyperultima/ui/account-menu';

const { user, roleGroups, organizations } = fromOidcClaims(decodeJwt(accessToken), {
  clientId: 'my-app', // its roles (Keycloak resource_access) get their own group
});
```

Reads the standard profile claims (`name`, `given_name`, `family_name`, `preferred_username`, `email`, `picture`), a plain `roles` list, and Keycloak's `realm_access`, `resource_access` and `organization` claims when present. Keycloak's built-in roles are hidden (`hideRoles` to change). `decodeJwt` doesn't verify the token: use it for display only.

### Launcher API

`createLauncherSource` reads the apps from an HTTP API and records launches:

```ts
import { createLauncherSource } from '@hyperultima/ui/account-menu';

const launcher = createLauncherSource({
  baseUrl: 'https://launcher.example.com/api',
  accessToken: () => oauth.getAccessToken(), // sent as a bearer token, only to baseUrl
});

loadApps = () => launcher.list().then((apps) => this.apps.set(apps));
recordLaunch = (app: AccountApp) => launcher.launch(app);
```

The contract (change it with `listPath`, `launchPath` and `map`):

- `GET {baseUrl}/applications` → `200` with a JSON array of the user's apps. Each item: `id`, `name`, `url`, and optionally `description`, `icon_url` (an image URL; `image_url` also works), `icon_dark_url` (the icon for dark mode; `image_dark_url` also works), `color`, `favorite`, `last_opened_at` (ISO date), `open_in_new_tab`. camelCase names (`iconUrl`, `iconDarkUrl`, `lastUsedAt`, `newTab`) are accepted too.
- `POST {baseUrl}/applications/{id}/open` → any `2xx`. Records a launch; failures are ignored.
- Called from the browser with `Authorization: Bearer <token>` and no cookies, so the API must allow your app's origin (CORS). Icons are loaded by `<img>`, without the token: serve them publicly.

## Action button

`<button hlmActionBtn>` is a button for an action with a result. While `loading` is true it is disabled and its icon is replaced by a circular progress icon; when `loading` turns false it draws a tick for 1.4 s (`successMs`) and returns to the normal button. The tick only follows a request the user started by clicking the button (or pressing Enter in its form): when code sets `loading` (first load of a page, another button sharing the signal) the button shows the progress icon but ends without the tick. It takes the `variant` and `size` of `hlmBtn`, also the icon sizes.

```html
<button hlmActionBtn [loading]="saving()" (click)="save()">
  <ng-icon name="lucideSave" />
  Save
</button>
```

- Text buttons carry their icon on the left (an `<ng-icon>` as the first child), so the spinner and tick take its place without moving the text. Icon buttons (`size="icon"`) hold the icon alone.
- Request failed: set `[failed]="true"` when `loading` ends to skip the tick and show the error your own way.
- No request, only a result (copy to clipboard): `#b="hlmActionBtn"` and call `b.confirm()`.

## Sign in

`<hlm-sign-in>` is a full-page sign-in screen for apps that sign in through an identity provider (one button, then a redirect). Wide screens show two columns: a brand panel (icon and name, `headline`, `tagline`, `features`, `footnote`) and the sign-in column; phones show the column only, with the icon and name above the title. Put it alone on the login route.

```html
<hlm-sign-in
  logo="/assets/logo/app.svg"
  logoDark="/assets/logo/app-dark.svg"
  appName="Acme"
  headline="Everything your team runs, in one place"
  tagline="One account for every app."
  [features]="[{ icon: 'lucideKeyRound', title: 'Single sign-on', description: 'One account for every app.' }]"
  footnote="© Acme Inc."
  [links]="[{ label: 'Privacy', href: '/privacy' }]"
  [loading]="redirecting()"
  (signIn)="login()"
/>
```

- Inputs: `logo`, `logoDark` (square icons without text, light and dark mode; `logoDark` defaults to `logo`), `appName` (shown as text beside the icon), `headline`, `tagline`, `features` (`{ title, description?, icon? }`; icons are your app's, default a tick), `footnote`, `title` (`Sign in`), `description`, `buttonLabel` (`Continue with SSO`), `loading` (disables the button and shows a spinner), `links` (`{ label, href, newTab? }`), `themeToggle` (true; uses `HlmThemeService`).
- Output: `signIn`. Anything inside the element is projected under the button (a note, an error).

## Sidebar layout

The sidebar is Spartan's, drawn as a floating card by default. Pick another look once, for the whole app, with the provider:

```ts
import { provideHlmSidebarConfig } from '@hyperultima/ui/sidebar';

// app.config.ts (optional; `variant` defaults to 'floating')
provideHlmSidebarConfig({ variant: 'floating' }); // or 'inset' or 'sidebar'
```

- `floating` (default): the sidebar is a card, and the page area beside it is exactly window-high with two cards: the `<header>` (top bar) and the element right after it (the routed page, class `page-view`), which scrolls inside itself, on a backdrop (soft grey in light mode, the near-black page background in dark mode, so the cards stand out in both).
- `inset`: Spartan's panel look. The page area is one rounded panel with 0.5rem around it, window-high, with the page scrolling inside it below the `<header>`.
- `sidebar`: Spartan's plain look, with a normal scrolling page.
- A `variant` input on a single `<hlm-sidebar>` still overrides the provider for that sidebar.
- The menu entries get a highlight that slides to the active entry in every variant.

## Theme toggle

`<hlm-theme-toggle>` is an icon button (monitor, sun or moon) with a System / Light / Dark menu, on top of `HlmThemeService` (`mode`, `isDark`, `set(mode)`). The service saves the choice in localStorage, puts the `dark` class on `<html>`, follows the OS in system mode and fades colours while switching.

```ts
import { HlmThemeToggleImports, provideHlmTheme } from '@hyperultima/ui/theme-toggle';

// app.config.ts (optional; these are the defaults)
provideHlmTheme({ storageKey: 'theme', darkClass: 'dark', modes: ['system', 'light', 'dark'], transitionMs: 300 });
```

To avoid a flash of the wrong theme, apply the saved mode before Angular starts:

```html
<!-- index.html, in <head> -->
<script>
  (function () {
    var mode = localStorage.getItem('theme') || 'system';
    var dark = mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
  })();
</script>
```

## Data table

`<hlm-data-table>` renders rows from column definitions on top of the helm table: skeleton rows while `data` is `null`, an empty state when it is `[]`, sortable headers, optional paging and clickable or linked rows. It scrolls sideways on narrow screens.

```ts
import { type DataTableColumn, HlmDataTableImports } from '@hyperultima/ui/data-table';

columns: DataTableColumn<Invoice>[] = [
  { key: 'id', header: 'Invoice', sortable: true, class: 'font-medium' },
  { key: 'customer', header: 'Customer', hideBelow: 'md' },
  { key: 'status', header: 'Status' },
  { key: 'amount', header: 'Amount', sortable: true, align: 'end', value: (r) => r.amount },
];
```

```html
<hlm-data-table [data]="invoices()" [columns]="columns" [pageSize]="25" [rowLink]="link">
  <ng-template hlmDataTableCell="status" let-row>
    <span hlmBadge>{{ row.status }}</span>
  </ng-template>
  <ng-template hlmDataTableEmpty>…an hlmEmpty with an action…</ng-template>
  <ng-template hlmDataTableRowMenu let-row>
    <hlm-dropdown-menu>…hlmDropdownMenuItem buttons for the row…</hlm-dropdown-menu>
  </ng-template>
</hlm-data-table>
```

**Row actions are written once, with `hlmDataTableRowMenu`.** The table shows that menu behind a "⋮" button in a trailing column and as the context menu of the row (right click), so every action is reachable both ways. Any table with a three-dots menu does this; do not hand-make an actions column. Rows `menuFor` rejects get neither the button nor the context menu (the browser's own menu stays).

| Input | Type | Default | |
|---|---|---|---|
| `data` | `T[] \| null \| undefined` | `undefined` | Rows; `null` / `undefined` shows `skeletonRows` skeleton rows. With `totalRows`, the current page only |
| `columns` | `DataTableColumn<T>[]` | required | `key`, `header`, `value?(row)`, `align?: 'start' \| 'end'`, `sortable?`, `hideBelow?: 'sm' \| 'md' \| 'lg' \| 'xl'`, `class?` |
| `rowId` | `(row) => unknown` | `row.id` | Row identity for change tracking |
| `rowLink` | `(row) => string \| any[]` | `null` | Makes rows router links |
| `clickableRows` | `boolean` | `false` | Hover style and keyboard focus for rows handled with `(rowClick)` |
| `skeletonRows` | `number` | `5` | |
| `menuFor` / `menuLabel` | `(row) => boolean` / `string` | all rows / `'Row actions'` | With an `ng-template hlmDataTableRowMenu`: which rows have actions, and the label of the "⋮" button |
| `emptyTitle` / `emptyDescription` | `string` | `'No results'` / `''` | Default empty state; an `ng-template hlmDataTableEmpty` replaces it |
| `sort` | `DataTableSort \| null` | `null` | Two-way (`[(sort)]`): `{ key, direction: 'asc' \| 'desc' }`; headers cycle asc → desc → none |
| `manualSort` | `boolean` | `false` | Only report sort changes (the server sorts) |
| `pageSize` | `number \| null` | `null` | Rows per page; shows the count and a previous / next button group |
| `page` | `number` | `1` | Two-way (`[(page)]`), from 1 |
| `totalRows` | `number \| null` | `null` | Server side paging: rows on all pages (`data` is one page) |
| `countLabel` | `(n) => string` | `'n results'` | Text of the count under the table |

Output: `rowClick` (the row; also Enter on a focused row). Cell templates get the row as `$implicit` and the column's value as `value`.
