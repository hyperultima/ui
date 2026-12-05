import { Component, signal } from '@angular/core';
import type { ToggleValue } from '@spartan-ng/brain/toggle-group';
import { HlmToggleGroupImports } from '@hyperultima/ui/toggle-group';
import type { Demo } from '../common/registry/registry';

/** Template of the "Single choice" example, rendered and shown as code. */
const singleChoiceTemplate = `
<hlm-toggle-group
  type="single"
  variant="outline"
  [nullable]="false"
  [value]="layout()"
  (valueChange)="layout.set($event)"
  aria-label="Layout"
>
  <button hlmToggleGroupItem value="card">Card</button>
  <button hlmToggleGroupItem value="split">Split</button>
  <button hlmToggleGroupItem value="minimal">Minimal</button>
</hlm-toggle-group>
`;

/** toggle-group: Single choice example. */
@Component({
  imports: [HlmToggleGroupImports],
  template: singleChoiceTemplate,
})
class ToggleGroupSingleChoiceDemo {
  protected readonly layout = signal<ToggleValue<string>>('card');
}

export const demos: Demo[] = [
  { title: 'Single choice', component: ToggleGroupSingleChoiceDemo, code: singleChoiceTemplate },
];
