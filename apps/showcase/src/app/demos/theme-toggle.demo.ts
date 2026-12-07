import { Component } from '@angular/core';
import { HlmThemeToggleImports } from '@hyperultima/ui/theme-toggle';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-theme-toggle />
`;

const defaultScript = `
// Optional, in app.config.ts (these are the defaults)
import { provideHlmTheme } from '@hyperultima/ui/theme-toggle';

provideHlmTheme({ storageKey: 'theme', darkClass: 'dark', modes: ['system', 'light', 'dark'] });

// Or without the button: inject(HlmThemeService).set('dark')
`;

/** theme-toggle: Default example. */
@Component({
  imports: [HlmThemeToggleImports],
  template: defaultTemplate,
})
class ThemeToggleDefaultDemo {}

export const demos: Demo[] = [
  {
    title: 'Default',
    component: ThemeToggleDefaultDemo,
    code: defaultTemplate,
    script: defaultScript,
  },
];
