import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideMonitor, lucideMoon, lucideSun } from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmDropdownMenuImports } from '@hyperultima/ui/dropdown-menu';
import { type HlmThemeMode, HlmThemeService } from './hlm-theme.service';

const ICONS: Record<HlmThemeMode, string> = {
  system: 'lucideMonitor',
  light: 'lucideSun',
  dark: 'lucideMoon',
};

/** Texts of the toggle, for translation. `{mode}` is replaced with the mode's label. */
export interface HlmThemeToggleLabels {
  trigger: string;
  system: string;
  light: string;
  dark: string;
}

export const DEFAULT_THEME_TOGGLE_LABELS: HlmThemeToggleLabels = {
  trigger: 'Theme: {mode}',
  system: 'System',
  light: 'Light',
  dark: 'Dark',
};

/**
 * Icon button showing the current mode (monitor, sun or moon) with a menu of
 * the modes. Uses {@link HlmThemeService}; configure it with `provideHlmTheme`.
 */
@Component({
  selector: 'hlm-theme-toggle',
  imports: [NgIcon, HlmButtonImports, HlmDropdownMenuImports],
  providers: [provideIcons({ lucideCheck, lucideMonitor, lucideMoon, lucideSun })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'data-slot': 'theme-toggle', class: 'inline-flex' },
  template: `
    <button
      hlmBtn
      type="button"
      variant="ghost"
      size="icon"
      [hlmDropdownMenuTrigger]="menu"
      [align]="align()"
      [attr.aria-label]="text().trigger.replace('{mode}', text()[theme.mode()])"
    >
      <ng-icon [name]="icons[theme.mode()]" />
    </button>

    <ng-template #menu>
      <hlm-dropdown-menu class="w-36">
        @for (mode of theme.modes; track mode) {
          <button hlmDropdownMenuItem type="button" (click)="theme.set(mode)">
            <ng-icon [name]="icons[mode]" />
            {{ text()[mode] }}
            @if (theme.mode() === mode) {
              <ng-icon name="lucideCheck" class="ms-auto" />
            }
          </button>
        }
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class HlmThemeToggle {
  protected readonly theme = inject(HlmThemeService);
  protected readonly icons = ICONS;

  /** Menu alignment to the button. */
  readonly align = input<'start' | 'center' | 'end'>('end');
  /** Text overrides. */
  readonly labels = input<Partial<HlmThemeToggleLabels>>({});

  protected readonly text = computed(() => ({ ...DEFAULT_THEME_TOGGLE_LABELS, ...this.labels() }));
}
