import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLogOut, lucideSettings, lucideUser } from '@ng-icons/lucide';
import { HlmContextMenuImports } from '@hyperultima/ui/context-menu';
import { HlmDropdownMenuImports } from '@hyperultima/ui/dropdown-menu';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div
  [hlmContextMenuTrigger]="menu"
  class="text-muted-foreground flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm"
>
  Right-click here
</div>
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

/** context-menu: Default example. */
@Component({
  imports: [NgIcon, HlmContextMenuImports, HlmDropdownMenuImports],
  providers: [provideIcons({ lucideLogOut, lucideSettings, lucideUser })],
  template: defaultTemplate,
})
class ContextMenuDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: ContextMenuDefaultDemo, code: defaultTemplate },
];
