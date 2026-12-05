import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBold, lucideItalic, lucideUnderline } from '@ng-icons/lucide';
import { HlmToggleImports } from '@hyperultima/ui/toggle';
import type { Demo } from '../common/registry/registry';

/** Template of the "Variants" example, rendered and shown as code. */
const variantsTemplate = `
<button hlmToggle aria-label="Bold"><ng-icon name="lucideBold" /></button>
<button hlmToggle variant="outline" aria-label="Italic"><ng-icon name="lucideItalic" /></button>
<button hlmToggle disabled aria-label="Underline"><ng-icon name="lucideUnderline" /></button>
`;

/** toggle: Variants example. */
@Component({
  imports: [NgIcon, HlmToggleImports],
  providers: [provideIcons({ lucideBold, lucideItalic, lucideUnderline })],
  template: variantsTemplate,
})
class ToggleVariantsDemo {}

export const demos: Demo[] = [
  { title: 'Variants', component: ToggleVariantsDemo, code: variantsTemplate },
];
