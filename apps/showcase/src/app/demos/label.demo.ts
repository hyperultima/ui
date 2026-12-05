import { Component } from '@angular/core';
import { HlmLabelImports } from '@hyperultima/ui/label';
import { HlmCheckboxImports } from '@hyperultima/ui/checkbox';
import type { Demo } from '../common/registry/registry';

/** Template of the "With a control" example, rendered and shown as code. */
const withAControlTemplate = `
<div class="flex items-center gap-2">
  <hlm-checkbox inputId="terms" />
  <label hlmLabel for="terms">Accept terms and conditions</label>
</div>
`;

/** label: With a control example. */
@Component({
  imports: [HlmLabelImports, HlmCheckboxImports],
  template: withAControlTemplate,
})
class LabelWithAControlDemo {}

export const demos: Demo[] = [
  { title: 'With a control', component: LabelWithAControlDemo, code: withAControlTemplate },
];
