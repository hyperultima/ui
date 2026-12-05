import { Component } from '@angular/core';
import { HlmSpinnerImports } from '@hyperultima/ui/spinner';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/**
 * Template of the "Default" example, rendered and shown as code. The icon is 1em, so the
 * spinner is sized with font-size (`text-*`), not `size-*`.
 */
const defaultTemplate = `
<hlm-spinner />
<hlm-spinner class="text-[length:--spacing(8)]" />
<button hlmBtn disabled><hlm-spinner /> Saving</button>
`;

/** spinner: Default example. */
@Component({
  imports: [HlmSpinnerImports, HlmButtonImports],
  template: defaultTemplate,
})
class SpinnerDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: SpinnerDefaultDemo, code: defaultTemplate },
];
