import { Injectable, inject } from '@angular/core';
import { HlmThemeService } from '@hyperultima/ui/theme-toggle';

export type Theme = 'light' | 'dark' | 'system';

/**
 * The showcase's light / dark switch, on top of the kit's HlmThemeService
 * (localStorage `theme`, `dark` class on <html>), so the header button and
 * the Theme Toggle demo always agree. index.html applies the stored mode
 * before boot.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly _theme = inject(HlmThemeService);

  /** The chosen mode. */
  readonly mode = this._theme.mode;

  /** Switches between light and dark from whatever is showing now. */
  toggle(): void {
    this._theme.set(this._theme.isDark() ? 'light' : 'dark');
  }
}
