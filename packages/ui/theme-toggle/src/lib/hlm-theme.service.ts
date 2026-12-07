import { DOCUMENT } from '@angular/common';
import {
  computed,
  DestroyRef,
  type EnvironmentProviders,
  inject,
  Injectable,
  InjectionToken,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';

export type HlmThemeMode = 'system' | 'light' | 'dark';

export interface HlmThemeConfig {
  /** localStorage key of the chosen mode. Default `theme`. */
  storageKey: string;
  /** Class put on <html> in dark mode. Default `dark`. */
  darkClass: string;
  /** Modes offered, in menu order. Default system, light, dark. */
  modes: HlmThemeMode[];
  /** Fade colours for this long when switching (0 = off). Default 300 ms. */
  transitionMs: number;
}

export const HLM_THEME_DEFAULTS: HlmThemeConfig = {
  storageKey: 'theme',
  darkClass: 'dark',
  modes: ['system', 'light', 'dark'],
  transitionMs: 300,
};

export const HLM_THEME_CONFIG = new InjectionToken<HlmThemeConfig>('HLM_THEME_CONFIG', {
  providedIn: 'root',
  factory: () => HLM_THEME_DEFAULTS,
});

/** Overrides the theme settings (storage key, dark class, modes, fade). */
export function provideHlmTheme(config: Partial<HlmThemeConfig>): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: HLM_THEME_CONFIG, useValue: { ...HLM_THEME_DEFAULTS, ...config } },
  ]);
}

/**
 * Light / dark / system mode: keeps the choice in localStorage and the dark
 * class on <html>, and follows the OS while in "system". To avoid a flash on
 * load, apply the saved mode with a small inline script in index.html (see
 * the package README).
 */
@Injectable({ providedIn: 'root' })
export class HlmThemeService {
  private readonly _config = inject(HLM_THEME_CONFIG);
  private readonly _document = inject(DOCUMENT);
  private readonly _media = this._document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');
  private readonly _systemDark = signal(!!this._media?.matches);

  readonly modes = this._config.modes;
  /** The chosen mode. */
  readonly mode = signal<HlmThemeMode>(this.stored());
  /** Whether the page is dark right now (the mode, or the OS in "system"). */
  readonly isDark = computed(
    () => this.mode() === 'dark' || (this.mode() === 'system' && this._systemDark()),
  );

  constructor() {
    const onChange = (e: MediaQueryListEvent) => {
      this._systemDark.set(e.matches);
      if (this.mode() === 'system') this.apply(true);
    };
    this._media?.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => this._media?.removeEventListener('change', onChange));
    this.apply(false);
  }

  /** Switches the mode, remembers it and recolours the page */
  set(mode: HlmThemeMode) {
    this.mode.set(mode);
    try {
      localStorage.setItem(this._config.storageKey, mode);
    } catch {
      // Storage may be unavailable (private mode); the choice lasts this visit
    }
    this.apply(true);
  }

  /** The saved mode, or "system" when there is none (or it is not offered) */
  private stored(): HlmThemeMode {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(this._config.storageKey);
    } catch {
      // No storage: use the default
    }
    return this._config.modes.includes(saved as HlmThemeMode)
      ? (saved as HlmThemeMode)
      : (this._config.modes[0] ?? 'system');
  }

  /** Puts the dark class on <html>, fading colours while switching */
  private apply(animate: boolean) {
    const root = this._document.documentElement;
    const fade = animate && this._config.transitionMs > 0;
    if (fade) root.classList.add('hlm-theme-transition');
    root.classList.toggle(this._config.darkClass, this.isDark());
    if (fade) setTimeout(() => root.classList.remove('hlm-theme-transition'), this._config.transitionMs);
  }
}
