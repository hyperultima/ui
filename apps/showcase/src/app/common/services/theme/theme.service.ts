import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark' | 'system';

/**
 * Light / dark / system mode. Toggles the `dark` class on <html>, which the
 * @hyperultima/ui theme reads; index.html applies the stored mode before boot.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly _root = inject(DOCUMENT).documentElement;
  private readonly _media = matchMedia('(prefers-color-scheme: dark)');

  /** The chosen mode, persisted in localStorage `theme`. */
  readonly mode = signal<Theme>((localStorage.getItem('theme') as Theme | null) ?? 'system');

  constructor() {
    effect(() => {
      const mode = this.mode();
      localStorage.setItem('theme', mode);
      this._root.classList.toggle('dark', this._isDark(mode));
    });
    // Follow the OS while in "system" mode
    this._media.addEventListener('change', () => {
      if (this.mode() === 'system') this._root.classList.toggle('dark', this._media.matches);
    });
  }

  /** Switches between light and dark from whatever is showing now. */
  toggle(): void {
    this.mode.set(this._root.classList.contains('dark') ? 'light' : 'dark');
  }

  /** Whether `mode` renders dark right now. */
  private _isDark(mode: Theme): boolean {
    return mode === 'dark' || (mode === 'system' && this._media.matches);
  }
}
