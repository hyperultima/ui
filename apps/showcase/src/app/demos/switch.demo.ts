import { Component, signal } from '@angular/core';
import { HlmSwitchImports } from '@hyperultima/ui/switch';
import { HlmLabelImports } from '@hyperultima/ui/label';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="flex items-center gap-2">
  <hlm-switch inputId="2fa" [checked]="on()" (checkedChange)="on.set($event)" />
  <label hlmLabel for="2fa">Require two-factor ({{ on() ? 'on' : 'off' }})</label>
</div>
`;

/** switch: Default example. */
@Component({
  imports: [HlmSwitchImports, HlmLabelImports],
  template: defaultTemplate,
})
class SwitchDefaultDemo {
  protected readonly on = signal(false);
}

export const demos: Demo[] = [
  { title: 'Default', component: SwitchDefaultDemo, code: defaultTemplate },
];
