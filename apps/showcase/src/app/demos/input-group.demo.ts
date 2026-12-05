import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCopy, lucideSearch } from '@ng-icons/lucide';
import { HlmInputGroupImports } from '@hyperultima/ui/input-group';
import type { Demo } from '../common/registry/registry';

/** Template of the "Addons" example, rendered and shown as code. */
const addonsTemplate = `
<div class="grid w-full max-w-sm gap-4">
  <div hlmInputGroup>
    <div hlmInputGroupAddon><ng-icon name="lucideSearch" /></div>
    <input hlmInputGroupInput placeholder="Search" />
  </div>
  <div hlmInputGroup>
    <div hlmInputGroupAddon><span hlmInputGroupText>https://</span></div>
    <input hlmInputGroupInput placeholder="example.com" />
    <div hlmInputGroupAddon align="inline-end">
      <button hlmInputGroupButton size="icon-xs" aria-label="Copy">
        <ng-icon name="lucideCopy" />
      </button>
    </div>
  </div>
</div>
`;

/** input-group: Addons example. */
@Component({
  imports: [NgIcon, HlmInputGroupImports],
  providers: [provideIcons({ lucideCopy, lucideSearch })],
  template: addonsTemplate,
})
class InputGroupAddonsDemo {}

export const demos: Demo[] = [
  { title: 'Addons', component: InputGroupAddonsDemo, code: addonsTemplate },
];
