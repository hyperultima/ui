import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown, lucideCopy, lucidePencil, lucideTrash2 } from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmButtonGroupImports } from '@hyperultima/ui/button-group';
import { HlmInputImports } from '@hyperultima/ui/input';
import type { Demo } from '../common/registry/registry';

/** Template of the "Actions" example, rendered and shown as code. */
const actionsTemplate = `
<div hlmButtonGroup aria-label="Item actions">
  <button hlmBtn variant="outline"><ng-icon name="lucidePencil" /> Edit</button>
  <button hlmBtn variant="outline"><ng-icon name="lucideCopy" /> Duplicate</button>
  <button hlmBtn variant="outline" aria-label="More"><ng-icon name="lucideChevronDown" /></button>
</div>
`;

/** button-group: Actions example. */
@Component({
  imports: [NgIcon, HlmButtonImports, HlmButtonGroupImports],
  providers: [provideIcons({ lucideChevronDown, lucideCopy, lucidePencil })],
  template: actionsTemplate,
})
class ButtonGroupActionsDemo {}

/** Template of the "With input" example, rendered and shown as code. */
const inputTemplate = `
<div hlmButtonGroup class="w-full max-w-sm">
  <input hlmInput placeholder="Search…" aria-label="Search" />
  <button hlmBtn variant="outline">Search</button>
</div>
`;

/** button-group: With input example. */
@Component({
  imports: [HlmButtonImports, HlmButtonGroupImports, HlmInputImports],
  template: inputTemplate,
})
class ButtonGroupInputDemo {}

/** Template of the "Vertical" example, rendered and shown as code. */
const verticalTemplate = `
<div hlmButtonGroup orientation="vertical" aria-label="Edit">
  <button hlmBtn variant="outline" size="icon" aria-label="Edit"><ng-icon name="lucidePencil" /></button>
  <button hlmBtn variant="outline" size="icon" aria-label="Copy"><ng-icon name="lucideCopy" /></button>
  <button hlmBtn variant="outline" size="icon" aria-label="Delete"><ng-icon name="lucideTrash2" /></button>
</div>
`;

/** button-group: Vertical example. */
@Component({
  imports: [NgIcon, HlmButtonImports, HlmButtonGroupImports],
  providers: [provideIcons({ lucideCopy, lucidePencil, lucideTrash2 })],
  template: verticalTemplate,
})
class ButtonGroupVerticalDemo {}

export const demos: Demo[] = [
  { title: 'Actions', component: ButtonGroupActionsDemo, code: actionsTemplate },
  { title: 'With input', component: ButtonGroupInputDemo, code: inputTemplate },
  { title: 'Vertical', component: ButtonGroupVerticalDemo, code: verticalTemplate },
];
