import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideLogIn } from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmSpinnerImports } from '@hyperultima/ui/spinner';
import { HlmThemeToggleImports } from '@hyperultima/ui/theme-toggle';

/** One point on the brand panel. `icon` is an ng-icons name your app provides (default: a tick). */
export interface HlmSignInFeature {
  title: string;
  description?: string;
  icon?: string;
}

/** A link under the sign-in button (privacy, terms, help). */
export interface HlmSignInLink {
  label: string;
  href: string;
  /** Open in a new tab */
  newTab?: boolean;
}

/**
 * Full-page sign-in screen for apps that sign in through an identity provider.
 *
 * Wide screens get two columns: a brand panel (icon and name, headline, tagline, a few
 * features, a footnote) on a faint dotted background with a glow in the
 * primary colour, and the sign-in column. Phones get the sign-in column only,
 * with the icon and name above the title. The column holds the title, description,
 * one full-width button (`signIn`), anything you project (a note, an error)
 * and the links. A theme toggle sits in the top corner unless `themeToggle`
 * is false.
 *
 * ```html
 * <hlm-sign-in
 *   logo="/assets/logo/app.svg"
 *   logoDark="/assets/logo/app-dark.svg"
 *   appName="Acme"
 *   headline="Everything your team ships, in one place"
 *   [features]="[{ title: 'Single sign-on', description: 'One account for every app.' }]"
 *   [loading]="auth.redirecting()"
 *   (signIn)="auth.login()"
 * />
 * ```
 */
@Component({
  selector: 'hlm-sign-in',
  imports: [NgTemplateOutlet, NgIcon, HlmButtonImports, HlmSpinnerImports, HlmThemeToggleImports],
  providers: [provideIcons({ lucideCheck, lucideLogIn })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'data-slot': 'sign-in', class: 'block' },
  template: `
    <div class="bg-background text-foreground grid min-h-dvh lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <!-- Brand panel: wide screens only -->
      <aside class="bg-muted/40 relative hidden overflow-hidden border-e p-12 lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_75%)]"
        ></div>
        <div
          aria-hidden="true"
          class="bg-primary/15 pointer-events-none absolute -top-40 -left-40 size-[28rem] rounded-full blur-3xl"
        ></div>

        <div class="relative">
          <ng-container *ngTemplateOutlet="logoTpl; context: { size: 'size-10' }" />
        </div>

        <div class="animate-in fade-in slide-in-from-bottom-2 relative max-w-md space-y-6 duration-500">
          @if (headline()) {
            <h2 class="text-3xl font-semibold tracking-tight text-balance">{{ headline() }}</h2>
          }
          @if (tagline()) {
            <p class="text-muted-foreground text-pretty">{{ tagline() }}</p>
          }
          @if (features().length) {
            <ul class="space-y-4 pt-2">
              @for (f of features(); track f.title) {
                <li class="flex gap-3">
                  <span
                    class="bg-background text-primary ring-border flex size-8 shrink-0 items-center justify-center rounded-lg shadow-xs ring-1"
                  >
                    <ng-icon [name]="f.icon || 'lucideCheck'" class="text-base" />
                  </span>
                  <div class="min-w-0">
                    <p class="text-sm font-medium">{{ f.title }}</p>
                    @if (f.description) {
                      <p class="text-muted-foreground text-sm">{{ f.description }}</p>
                    }
                  </div>
                </li>
              }
            </ul>
          }
        </div>

        <p class="text-muted-foreground relative text-xs">{{ footnote() }}</p>
      </aside>

      <!-- Sign-in column -->
      <main class="flex min-w-0 flex-col p-6 sm:p-10">
        <div class="flex h-9 justify-end">
          @if (themeToggle()) {
            <hlm-theme-toggle />
          }
        </div>

        <div
          class="animate-in fade-in slide-in-from-bottom-2 mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 py-10 duration-500"
        >
          <div class="lg:hidden">
            <ng-container *ngTemplateOutlet="logoTpl; context: { size: 'size-10' }" />
          </div>

          <div class="space-y-1.5">
            <h1 class="text-2xl font-semibold tracking-tight">{{ title() }}</h1>
            @if (description()) {
              <p class="text-muted-foreground text-sm text-pretty">{{ description() }}</p>
            }
          </div>

          <button
            hlmBtn
            type="button"
            size="lg"
            class="w-full"
            [disabled]="loading()"
            [attr.aria-busy]="loading() ? 'true' : null"
            (click)="signIn.emit()"
          >
            @if (loading()) {
              <hlm-spinner class="size-4" />
            } @else {
              <ng-icon name="lucideLogIn" />
            }
            {{ buttonLabel() }}
          </button>

          <ng-content />
        </div>

        @if (links().length || footnote()) {
          <footer class="text-muted-foreground flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs">
            @for (l of links(); track l.href) {
              <a
                class="hover:text-foreground underline-offset-4 transition-colors hover:underline"
                [href]="l.href"
                [attr.target]="l.newTab ? '_blank' : null"
                [attr.rel]="l.newTab ? 'noopener' : null"
                >{{ l.label }}</a
              >
            }
            @if (footnote()) {
              <span class="lg:hidden">{{ footnote() }}</span>
            }
          </footer>
        }
      </main>
    </div>

    <ng-template #logoTpl let-size="size">
      <div class="flex items-center gap-3">
        @if (logo()) {
          <img [class]="size + ' shrink-0 dark:hidden'" [src]="logo()" alt="" />
          <img [class]="'hidden ' + size + ' shrink-0 dark:block'" [src]="darkLogo()" alt="" />
        }
        <span class="text-lg font-semibold tracking-tight">{{ appName() }}</span>
      </div>
    </ng-template>
  `,
})
export class HlmSignIn {
  /** Square app icon for light mode (an image URL, no text in it); optional */
  public readonly logo = input<string>('');
  /** Icon for dark mode (default: `logo`) */
  public readonly logoDark = input<string>('');
  /** App name, shown as text beside the icon */
  public readonly appName = input<string>('');

  /** Brand panel: large headline */
  public readonly headline = input<string>('');
  /** Brand panel: a sentence under the headline */
  public readonly tagline = input<string>('');
  /** Brand panel: up to four points, each with an optional icon */
  public readonly features = input<HlmSignInFeature[]>([]);
  /** Small print at the bottom (copyright); also under the links on phones */
  public readonly footnote = input<string>('');

  /** Title of the sign-in column */
  public readonly title = input<string>('Sign in');
  /** Text under the title */
  public readonly description = input<string>('');
  /** Text of the sign-in button */
  public readonly buttonLabel = input<string>('Continue with SSO');
  /** Disables the button and shows a spinner (while redirecting to the provider) */
  public readonly loading = input(false, { transform: booleanAttribute });
  /** Links under the button */
  public readonly links = input<HlmSignInLink[]>([]);
  /** Shows the theme toggle in the top corner */
  public readonly themeToggle = input(true, { transform: booleanAttribute });

  /** The button was pressed: start the sign-in redirect */
  public readonly signIn = output<void>();

  /** Dark logo, falling back to the light one */
  protected readonly darkLogo = computed(() => this.logoDark() || this.logo());
}
