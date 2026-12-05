import { Component, signal } from '@angular/core';
import { HlmSliderImports } from '@hyperultima/ui/slider';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="grid w-full max-w-sm gap-3">
  <span class="text-sm">Volume · {{ value()[0] }}%</span>
  <hlm-slider
    [min]="0"
    [max]="100"
    [value]="value()"
    (valueChange)="value.set($event)"
    aria-label="Volume"
  />
</div>
`;

/** slider: Default example. */
@Component({
  imports: [HlmSliderImports],
  template: defaultTemplate,
})
class SliderDefaultDemo {
  protected readonly value = signal([40]);
}

export const demos: Demo[] = [
  { title: 'Default', component: SliderDefaultDemo, code: defaultTemplate },
];
