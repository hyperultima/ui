import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronsUpDown } from '@ng-icons/lucide';
import { HlmCollapsibleImports } from '@hyperultima/ui/collapsible';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-collapsible class="grid w-72 gap-2">
  <div class="flex items-center justify-between">
    <span class="text-sm font-semibold">3 starred repositories</span>
    <button hlmCollapsibleTrigger hlmBtn variant="ghost" size="icon-sm" aria-label="Toggle">
      <ng-icon name="lucideChevronsUpDown" />
    </button>
  </div>
  <div class="rounded-md border px-4 py-2 text-sm">spartan-ng/spartan</div>
  <hlm-collapsible-content class="grid gap-2">
    <div class="rounded-md border px-4 py-2 text-sm">angular/angular</div>
    <div class="rounded-md border px-4 py-2 text-sm">tailwindlabs/tailwindcss</div>
  </hlm-collapsible-content>
</hlm-collapsible>
`;

/** collapsible: Default example. */
@Component({
  imports: [NgIcon, HlmCollapsibleImports, HlmButtonImports],
  providers: [provideIcons({ lucideChevronsUpDown })],
  template: defaultTemplate,
})
class CollapsibleDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: CollapsibleDefaultDemo, code: defaultTemplate },
];
