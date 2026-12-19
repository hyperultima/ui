import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  inject,
  input,
  numberAttribute,
  output,
  signal,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideBuilding2,
  lucideLogOut,
  lucideMonitor,
  lucideMoon,
  lucideShieldCheck,
  lucideStar,
  lucideSun,
} from '@ng-icons/lucide';
import { HlmAvatarImports } from '@hyperultima/ui/avatar';
import { HlmBadgeImports } from '@hyperultima/ui/badge';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmPopoverImports } from '@hyperultima/ui/popover';
import { HlmSkeletonImports } from '@hyperultima/ui/skeleton';
import { HlmThemeService, type HlmThemeMode } from '@hyperultima/ui/theme-toggle';
import { HlmToggleGroupImports } from '@hyperultima/ui/toggle-group';
import { HlmTooltipImports } from '@hyperultima/ui/tooltip';
import {
  type AccountApp,
  type AccountAppsSort,
  type AccountMenuLabels,
  type AccountMenuLink,
  type AccountMenuUser,
  type AccountOrganization,
  type AccountRoleGroup,
  DEFAULT_ACCOUNT_MENU_LABELS,
} from './account-menu.types';
import { initialsOf, sortApps } from './account-menu.utils';
import { HlmAccountMenuAppIcon } from './hlm-account-menu-app-icon';

/** How long a same-tab launch waits for the `launch` handler before navigating anyway. */
const LAUNCH_WAIT_MS = 800;

/**
 * Account button (the user's initials or picture) that opens a popup with
 * the user, their organizations and roles, an apps grid, links and sign out.
 * It only displays data and reports actions: the app supplies the user, apps
 * and links, and handles sign out and organization changes.
 *
 * Needs `provideSpartanHlm()` (or `usePopover: false` on the CDK overlay) so
 * toasts stay above its popup.
 */
@Component({
  selector: 'hlm-account-menu',
  imports: [
    NgTemplateOutlet,
    NgIcon,
    HlmAvatarImports,
    HlmBadgeImports,
    HlmButtonImports,
    HlmPopoverImports,
    HlmSkeletonImports,
    HlmToggleGroupImports,
    HlmTooltipImports,
  ],
  providers: [
    provideIcons({ lucideBuilding2, lucideLogOut, lucideMonitor, lucideMoon, lucideShieldCheck, lucideStar, lucideSun }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'data-slot': 'account-menu', class: 'inline-flex' },
  template: `
    <!-- The popover focuses its first tabbable element when it opens (autoFocus is a boolean here,
         a string like "dialog" counts as true). The roles and +n icons come first and open their
         tooltip on focus, so they are tabindex -1: hover and aria-label still work. -->
    <hlm-popover
      [align]="align()"
      sideOffset="8"
      (stateChanged)="onState($event)"
    >
      <button
        hlmPopoverTrigger
        type="button"
        class="focus-visible:ring-ring/50 rounded-full transition-transform outline-none hover:scale-105 focus-visible:ring-3"
        [attr.aria-label]="text().trigger.replace('{name}', user().name)"
      >
        <ng-container *ngTemplateOutlet="avatar; context: { $implicit: 'size-8 text-xs' }" />
      </button>

      <div
        hlmPopoverContent
        *hlmPopoverPortal="let ctx"
        data-slot="account-menu-content"
        class="w-80 max-w-[calc(100vw-1rem)] gap-0 p-0"
      >
        <div class="p-4">
          <div class="flex items-start gap-3">
            <ng-container *ngTemplateOutlet="avatar; context: { $implicit: 'size-12 text-base' }" />
            <div class="min-w-0 flex-1">
              <p class="truncate font-medium">{{ user().name }}</p>
              @if (user().email) {
                <p class="text-muted-foreground truncate text-sm">{{ user().email }}</p>
              }
              @if (shownOrganizations(); as orgs) {
                <div class="mt-1.5 flex flex-wrap items-center gap-1">
                  @for (org of orgs; track org.id) {
                    @if (switchable()) {
                      <button
                        type="button"
                        hlmBadge
                        [variant]="org.id === currentOrganization() ? 'default' : 'secondary'"
                        class="max-w-full cursor-pointer truncate"
                        [attr.aria-pressed]="org.id === currentOrganization()"
                        (click)="organizationChange.emit(org.id); ctx.close()"
                      >
                        <ng-icon name="lucideBuilding2" /> {{ org.name }}
                      </button>
                    } @else {
                      <span hlmBadge variant="secondary" class="max-w-full truncate">
                        <ng-icon name="lucideBuilding2" /> {{ org.name }}
                      </span>
                    }
                  }
                  @if (hiddenOrganizations().length) {
                    <!-- The rest on hover; a click lists them all (to switch, when switchable) -->
                    <button
                      type="button"
                      tabindex="-1"
                      hlmBadge
                      variant="outline"
                      class="cursor-pointer"
                      [hlmTooltip]="orgsTip"
                      [attr.aria-label]="hiddenOrganizations().length + ' more: ' + hiddenNames()"
                      (click)="allOrganizations.set(true)"
                    >
                      +{{ hiddenOrganizations().length }}
                    </button>
                  }
                </div>
              }
            </div>
            @if (hasRoles() || version()) {
              <button
                type="button"
                tabindex="-1"
                class="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 rounded-md p-1 outline-none focus-visible:ring-3"
                [hlmTooltip]="rolesTip"
                [attr.aria-label]="rolesLabel()"
              >
                <ng-icon name="lucideShieldCheck" size="18" />
              </button>
            }
          </div>
          @if (accountLink(); as link) {
            <ng-container
              *ngTemplateOutlet="linkTpl; context: { $implicit: link, close: ctx.close, primary: true }"
            />
          }
        </div>

        @if (apps() !== undefined) {
          <div class="overflow-y-auto border-t p-2" [style.height]="appsHeight()">
            @if (sortedApps(); as list) {
              @if (list.length) {
                <ul class="grid gap-1" [style.grid-template-columns]="'repeat(' + columns() + ', minmax(0, 1fr))'">
                  @for (app of list; track app.id) {
                    <li>
                      <a
                        [href]="app.url"
                        [attr.target]="app.newTab ? '_blank' : null"
                        [attr.rel]="app.newTab ? 'noopener noreferrer' : null"
                        (click)="open(app, $event)"
                        class="hover:bg-accent focus-visible:ring-ring/50 relative flex flex-col items-center gap-1.5 rounded-lg p-2 text-center outline-none focus-visible:ring-3"
                        [title]="app.description || app.name"
                      >
                        @if (appIcon(); as custom) {
                          <ng-container *ngTemplateOutlet="custom.template; context: { $implicit: app }" />
                        } @else if (app.iconUrl && !broken().has(app.id)) {
                          <!-- A separate dark-mode icon replaces the light one under .dark -->
                          @let dark = app.iconDarkUrl && app.iconDarkUrl !== app.iconUrl && !broken().has(app.id + ':dark') ? app.iconDarkUrl : null;
                          <img
                            [src]="app.iconUrl"
                            alt=""
                            [class]="'size-10 rounded-xl object-contain' + (dark ? ' dark:hidden' : '')"
                            (error)="markBroken(app.id)"
                          />
                          @if (dark) {
                            <img
                              [src]="dark"
                              alt=""
                              class="hidden size-10 rounded-xl object-contain dark:block"
                              (error)="markBroken(app.id + ':dark')"
                            />
                          }
                        } @else {
                          <span
                            class="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-xl font-semibold"
                            [style.background-color]="app.color"
                            [style.color]="app.color ? 'white' : null"
                            aria-hidden="true"
                          >
                            {{ app.name.charAt(0).toUpperCase() }}
                          </span>
                        }
                        @if (app.favorite) {
                          <ng-icon
                            name="lucideStar"
                            size="12"
                            class="absolute top-1.5 right-3 fill-amber-400 text-amber-400"
                            [attr.aria-label]="text().favorite"
                          />
                        }
                        <span class="w-full truncate text-xs">{{ app.name }}</span>
                      </a>
                    </li>
                  }
                </ul>
              } @else {
                <p class="text-muted-foreground flex h-full items-center justify-center px-6 text-center text-sm">
                  {{ text().noApps }}
                </p>
              }
            } @else {
              <div class="grid gap-1" aria-hidden="true" [style.grid-template-columns]="'repeat(' + columns() + ', minmax(0, 1fr))'">
                @for (i of placeholders(); track i) {
                  <div class="flex flex-col items-center gap-1.5 p-2">
                    <hlm-skeleton class="size-10 rounded-xl" />
                    <hlm-skeleton class="h-3 w-12" />
                  </div>
                }
              </div>
            }
          </div>
        }

        @if (links().length) {
          <div class="flex min-h-10 flex-wrap items-center justify-between gap-2 border-t px-2 py-1.5" data-slot="account-menu-links">
            @for (link of links(); track link.label) {
              <ng-container *ngTemplateOutlet="linkTpl; context: { $implicit: link, close: ctx.close }" />
            }
          </div>
        }

        @if (theme()) {
          <div class="flex h-10 items-center justify-between gap-2 border-t px-4" data-slot="account-menu-theme">
            <span class="text-muted-foreground text-xs font-medium">{{ text().theme }}</span>
            <hlm-toggle-group
              type="single"
              variant="outline"
              size="sm"
              [nullable]="false"
              [value]="themeService.mode()"
              (valueChange)="themeService.set($any($event))"
              [attr.aria-label]="text().theme"
            >
              @for (mode of themeService.modes; track mode) {
                <button hlmToggleGroupItem [value]="mode" [attr.aria-label]="text()[mode]" [hlmTooltip]="text()[mode]">
                  <ng-icon [name]="themeIcons[mode]" />
                </button>
              }
            </hlm-toggle-group>
          </div>
        }

        <ng-content />

        <div class="flex h-10 items-center justify-end gap-2 border-t px-2" data-slot="account-menu-sign-out">
          @if (helpLink(); as help) {
            <span class="me-auto">
              <ng-container *ngTemplateOutlet="linkTpl; context: { $implicit: help, close: ctx.close }" />
            </span>
          }
          <button hlmBtn variant="destructive" size="sm" type="button" (click)="signOut.emit(); ctx.close()">
            <ng-icon name="lucideLogOut" /> {{ text().signOut }}
          </button>
        </div>
      </div>
    </hlm-popover>

    <ng-template #avatar let-size>
      <hlm-avatar [class]="size" class="shrink-0">
        @if (user().avatarUrl) {
          <img hlmAvatarImage [src]="user().avatarUrl" [alt]="user().name" />
        }
        <span hlmAvatarFallback class="bg-primary text-primary-foreground font-semibold">{{ initials() }}</span>
      </hlm-avatar>
    </ng-template>

    <ng-template #linkTpl let-link let-close="close" let-primary="primary">
      @if (link.href && !link.action) {
        <a
          hlmBtn
          [variant]="primary ? 'outline' : 'ghost'"
          size="sm"
          [class]="primary ? 'mt-3 w-full rounded-full' : ''"
          [href]="link.href"
          [attr.target]="link.newTab ? '_blank' : null"
          [attr.rel]="link.newTab ? 'noopener noreferrer' : null"
          (click)="close()"
        >
          @if (link.icon) {
            <ng-icon [name]="link.icon" />
          }
          {{ link.label }}
        </a>
      } @else {
        <button
          hlmBtn
          type="button"
          [variant]="primary ? 'outline' : 'ghost'"
          size="sm"
          [class]="primary ? 'mt-3 w-full rounded-full' : ''"
          (click)="link.action?.(); close()"
        >
          @if (link.icon) {
            <ng-icon [name]="link.icon" />
          }
          {{ link.label }}
        </button>
      }
    </ng-template>

    <ng-template #orgsTip>
      <ul class="max-w-64 space-y-0.5 py-0.5 text-xs">
        @for (org of hiddenOrganizations(); track org.id) {
          <li class="truncate">{{ org.name }}</li>
        }
      </ul>
    </ng-template>

    <ng-template #rolesTip>
      <div class="max-w-64 space-y-2 py-0.5 text-xs">
        @for (group of roleGroups(); track group.label) {
          <div>
            <p class="font-semibold">{{ group.label }}</p>
            <p>{{ group.roles.join(', ') || text().noRoles }}</p>
          </div>
        }
        @if (version(); as v) {
          <div>
            <p class="font-semibold">{{ text().version }}</p>
            <p>{{ v }}</p>
          </div>
        }
      </div>
    </ng-template>
  `,
})
export class HlmAccountMenu {
  /** The signed-in user. */
  readonly user = input.required<AccountMenuUser>();
  /** Role lists shown in the tooltip of the shield icon; the icon is hidden when every list is empty. */
  readonly roleGroups = input<AccountRoleGroup[]>([]);
  /** Organizations shown as badges under the email. */
  readonly organizations = input<AccountOrganization[]>([]);
  /** Id of the active organization (highlighted when switchable). */
  readonly currentOrganization = input<string | null>(null);
  /** Badges become buttons that emit `organizationChange` (only with more than one organization). */
  readonly organizationSwitchable = input(false, { transform: booleanAttribute });
  /** Apps grid: `undefined` hides it, `null` shows placeholders while loading, `[]` the empty text. */
  readonly apps = input<AccountApp[] | null | undefined>(undefined);
  /** Grid order. Default: favourites, then most recently used. */
  readonly appsSort = input<AccountAppsSort>('usage');
  /** Grid columns. */
  readonly columns = input(3, { transform: numberAttribute });
  /** Fixed height of the grid (it scrolls inside). */
  readonly appsHeight = input('14rem');
  /**
   * Called when an app is opened (e.g. to record usage). Same-tab apps wait
   * for it up to 800 ms before navigating, so leaving the page doesn't cancel it.
   */
  readonly launch = input<((app: AccountApp) => unknown) | null>(null);
  /** Prominent link under the user, e.g. the identity provider's account page. */
  readonly accountLink = input<AccountMenuLink | null>(null);
  /** Links under the grid. */
  readonly links = input<AccountMenuLink[]>([]);
  /**
   * Help / support link (e.g. the help desk's new-request page), shown on the
   * left of the Sign out row. Its icon must be provided by the app.
   */
  readonly helpLink = input<AccountMenuLink | null>(null);
  /**
   * Version of the running app (e.g. `1.4.0+abc1234`), shown in the tooltip of
   * the shield icon (with the roles) so users can quote it to support.
   */
  readonly version = input<string | null>(null);
  /** Text overrides. */
  readonly labels = input<Partial<AccountMenuLabels>>({});
  /** Popup alignment to the button. */
  readonly align = input<'start' | 'center' | 'end'>('end');
  /**
   * Shows a light / dark / system switch (the kit's `HlmThemeService`) above
   * sign out, so the top bar needs no separate theme toggle.
   */
  readonly theme = input(false, { transform: booleanAttribute });

  /** The popup opened: a good moment to load or refresh `apps`. */
  readonly opened = output<void>();
  /** An organization badge was picked (with `organizationSwitchable`). */
  readonly organizationChange = output<string>();
  /** Sign out was clicked. */
  readonly signOut = output<void>();

  protected readonly appIcon = contentChild(HlmAccountMenuAppIcon);
  protected readonly text = computed(() => ({ ...DEFAULT_ACCOUNT_MENU_LABELS, ...this.labels() }));
  /** Mode and modes for the theme switch. */
  protected readonly themeService = inject(HlmThemeService);
  /** Icon of each theme mode. */
  protected readonly themeIcons: Record<HlmThemeMode, string> = {
    system: 'lucideMonitor',
    light: 'lucideSun',
    dark: 'lucideMoon',
  };
  protected readonly initials = computed(
    () => this.user().initials || initialsOf(this.user().name, this.user().email),
  );
  protected readonly switchable = computed(
    () => this.organizationSwitchable() && this.organizations().length > 1,
  );
  /** Shows every organization badge instead of one and "+n" (after a click on "+n") */
  protected readonly allOrganizations = signal(false);
  /** The organization shown first: the current one, else the first */
  private readonly _firstOrganization = computed(
    () => this.organizations().find((o) => o.id === this.currentOrganization()) ?? this.organizations()[0],
  );
  /** Every organization but the first */
  private readonly _otherOrganizations = computed(() =>
    this.organizations().filter((o) => o !== this._firstOrganization()),
  );
  /** Badges shown: one organization (the current one), or all after "+n" was clicked */
  protected readonly shownOrganizations = computed(() => {
    const first = this._firstOrganization();
    if (!first) return null;
    return this.allOrganizations() ? [first, ...this._otherOrganizations()] : [first];
  });
  /** Organizations behind "+n", listed in its tooltip */
  protected readonly hiddenOrganizations = computed(() =>
    this.allOrganizations() ? [] : this._otherOrganizations(),
  );
  /** Names behind "+n", for screen readers */
  protected readonly hiddenNames = computed(() =>
    this.hiddenOrganizations()
      .map((o) => o.name)
      .join(', '),
  );
  protected readonly hasRoles = computed(() => this.roleGroups().some((g) => g.roles.length));
  protected readonly rolesLabel = computed(
    () =>
      `${this.text().roles}. ` +
      this.roleGroups()
        .map((g) => `${g.label}: ${g.roles.join(', ') || this.text().noRoles}`)
        .join('. ') +
      (this.version() ? `. ${this.text().version}: ${this.version()}` : ''),
  );
  protected readonly sortedApps = computed(() => {
    const apps = this.apps();
    return apps ? sortApps(apps, this.appsSort()) : null;
  });
  protected readonly placeholders = computed(() =>
    Array.from({ length: this.columns() * 2 }, (_, i) => i),
  );
  /** Apps whose image failed to load (they show the letter tile instead) */
  protected readonly broken = signal(new Set<string>());

  /** Emits `opened` when the popup opens */
  protected onState(state: string) {
    if (state === 'open') this.opened.emit();
    // Back to one badge and "+n" for the next time it opens
    if (state === 'closed') this.allOrganizations.set(false);
  }

  /** Remembers an app whose image failed */
  protected markBroken(id: string) {
    this.broken.update((set) => new Set(set).add(id));
  }

  /**
   * Opens an app through its link. With a `launch` handler, a same-tab app
   * (plain click) waits briefly for it; new-tab apps and modified clicks
   * (ctrl / cmd / shift / middle) are never held up.
   */
  protected async open(app: AccountApp, event: MouseEvent) {
    const handler = this.launch();
    if (!handler) return;
    const done = Promise.resolve()
      .then(() => handler(app))
      .catch(() => undefined);
    const modified = event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1;
    if (app.newTab || modified) return;
    event.preventDefault();
    await Promise.race([done, new Promise((r) => setTimeout(r, LAUNCH_WAIT_MS))]);
    location.assign(app.url);
  }
}
