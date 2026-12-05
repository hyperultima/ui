import { Component } from '@angular/core';
import { HlmInputImports } from '@hyperultima/ui/input';
import { HlmLabelImports } from '@hyperultima/ui/label';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="grid w-full max-w-sm gap-2">
  <label hlmLabel for="email">Email</label>
  <input hlmInput id="email" type="email" placeholder="name@example.com" />
</div>
`;

/** input: Default example. */
@Component({
  imports: [HlmInputImports, HlmLabelImports],
  template: defaultTemplate,
})
class InputDefaultDemo {}

/** Template of the "States" example, rendered and shown as code. */
const statesTemplate = `
<div class="grid w-full max-w-sm gap-3">
  <input hlmInput placeholder="Disabled" disabled />
  <input hlmInput placeholder="Invalid" aria-invalid="true" />
  <input hlmInput type="file" />
</div>
`;

/** input: States example. */
@Component({
  imports: [HlmInputImports, HlmLabelImports],
  template: statesTemplate,
})
class InputStatesDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: InputDefaultDemo, code: defaultTemplate },
  { title: 'States', component: InputStatesDemo, code: statesTemplate },
];
