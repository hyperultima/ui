import { Component, signal } from '@angular/core';
import { HlmCheckboxImports } from '@hyperultima/ui/checkbox';
import { HlmLabelImports } from '@hyperultima/ui/label';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="grid gap-3">
  <div class="flex items-center gap-2">
    <hlm-checkbox inputId="c1" [checked]="checked()" (checkedChange)="checked.set($event)" />
    <label hlmLabel for="c1">Email me about updates ({{ checked() ? 'on' : 'off' }})</label>
  </div>
  <div class="flex items-center gap-2">
    <hlm-checkbox inputId="c2" disabled />
    <label hlmLabel for="c2">Disabled</label>
  </div>
</div>
`;

/** checkbox: Default example. */
@Component({
  imports: [HlmCheckboxImports, HlmLabelImports],
  template: defaultTemplate,
})
class CheckboxDefaultDemo {
  protected readonly checked = signal(true);
}

export const demos: Demo[] = [
  { title: 'Default', component: CheckboxDefaultDemo, code: defaultTemplate },
];
