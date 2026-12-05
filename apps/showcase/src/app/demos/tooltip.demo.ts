import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSettings } from '@ng-icons/lucide';
import { HlmTooltipImports } from '@hyperultima/ui/tooltip';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<button hlmBtn variant="outline" hlmTooltip="Add to library">Hover me</button>
<button hlmBtn variant="outline" size="icon" hlmTooltip="Settings" aria-label="Settings">
  <ng-icon name="lucideSettings" />
</button>
`;

/** tooltip: Default example. */
@Component({
  imports: [NgIcon, HlmTooltipImports, HlmButtonImports],
  providers: [provideIcons({ lucideSettings })],
  template: defaultTemplate,
})
class TooltipDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: TooltipDefaultDemo, code: defaultTemplate },
];
