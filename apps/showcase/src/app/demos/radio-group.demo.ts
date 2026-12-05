import { Component, signal } from '@angular/core';
import { HlmRadioGroupImports } from '@hyperultima/ui/radio-group';
import { HlmLabelImports } from '@hyperultima/ui/label';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-radio-group [value]="plan()" (valueChange)="plan.set($event)" class="grid gap-3">
  @for (p of plans; track p) {
    <div class="flex items-center gap-2">
      <hlm-radio [value]="p" [inputId]="'plan-' + p">
        <hlm-radio-indicator indicator />
      </hlm-radio>
      <label hlmLabel [for]="'plan-' + p">{{ p }}</label>
    </div>
  }
</hlm-radio-group>
`;

/** radio-group: Default example. */
@Component({
  imports: [HlmRadioGroupImports, HlmLabelImports],
  template: defaultTemplate,
})
class RadioGroupDefaultDemo {
  protected readonly plans = ['Starter', 'Business', 'Enterprise'];
  protected readonly plan = signal<string | undefined>('Business');
}

export const demos: Demo[] = [
  { title: 'Default', component: RadioGroupDefaultDemo, code: defaultTemplate },
];
