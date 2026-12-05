import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLogOut, lucideSettings, lucideUser } from '@ng-icons/lucide';
import { HlmDropdownMenuImports } from '@hyperultima/ui/dropdown-menu';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<button hlmBtn variant="outline" [hlmDropdownMenuTrigger]="menu" align="start">Open menu</button>
<ng-template #menu>
  <hlm-dropdown-menu class="w-56">
    <hlm-dropdown-menu-label>My account</hlm-dropdown-menu-label>
    <hlm-dropdown-menu-group>
      <button hlmDropdownMenuItem>
        <ng-icon name="lucideUser" /> Profile
        <hlm-dropdown-menu-shortcut>⇧⌘P</hlm-dropdown-menu-shortcut>
      </button>
      <button hlmDropdownMenuItem><ng-icon name="lucideSettings" /> Settings</button>
    </hlm-dropdown-menu-group>
    <hlm-dropdown-menu-separator />
    <button hlmDropdownMenuItem><ng-icon name="lucideLogOut" /> Log out</button>
  </hlm-dropdown-menu>
</ng-template>
`;

/** dropdown-menu: Default example. */
@Component({
  imports: [NgIcon, HlmDropdownMenuImports, HlmButtonImports],
  providers: [provideIcons({ lucideLogOut, lucideSettings, lucideUser })],
  template: defaultTemplate,
})
class DropdownMenuDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: DropdownMenuDefaultDemo, code: defaultTemplate },
];
