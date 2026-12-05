import { Component, signal } from '@angular/core';
import { HlmSelectImports } from '@hyperultima/ui/select';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-select [(value)]="fruit">
  <hlm-select-trigger class="w-56">
    <hlm-select-value placeholder="Select a fruit" />
  </hlm-select-trigger>
  <hlm-select-content *hlmSelectPortal>
    <hlm-select-group>
      <hlm-select-label>Fruits</hlm-select-label>
      @for (f of fruits; track f) {
        <hlm-select-item [value]="f">{{ f }}</hlm-select-item>
      }
    </hlm-select-group>
  </hlm-select-content>
</hlm-select>
`;

/** select: Default example. */
@Component({
  imports: [HlmSelectImports],
  template: defaultTemplate,
})
class SelectDefaultDemo {
  protected readonly fruits = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple'];
  protected readonly fruit = signal<string | null | undefined>(undefined);
}

export const demos: Demo[] = [
  { title: 'Default', component: SelectDefaultDemo, code: defaultTemplate },
];
