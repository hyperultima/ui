import { Component } from '@angular/core';
import { HlmProgressImports } from '@hyperultima/ui/progress';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="grid w-full max-w-sm gap-2">
  <span class="text-sm">Uploading · {{ value }}%</span>
  <hlm-progress [value]="value" aria-label="Upload progress">
    <hlm-progress-indicator />
  </hlm-progress>
</div>
`;

/** progress: Default example. */
@Component({
  imports: [HlmProgressImports],
  template: defaultTemplate,
})
class ProgressDefaultDemo {
  protected readonly value = 66;
}

export const demos: Demo[] = [
  { title: 'Default', component: ProgressDefaultDemo, code: defaultTemplate },
];
