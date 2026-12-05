import { Component } from '@angular/core';
import { HlmPopoverImports } from '@hyperultima/ui/popover';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmInputImports } from '@hyperultima/ui/input';
import { HlmLabelImports } from '@hyperultima/ui/label';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-popover sideOffset="5">
  <button hlmPopoverTrigger hlmBtn variant="outline">Dimensions</button>
  <div hlmPopoverContent class="grid w-72 gap-4" *hlmPopoverPortal>
    <hlm-popover-header>
      <h4 hlmPopoverTitle>Dimensions</h4>
      <p hlmPopoverDescription>Set the size of the layer.</p>
    </hlm-popover-header>
    <div class="grid grid-cols-3 items-center gap-2">
      <label hlmLabel for="width">Width</label>
      <input hlmInput id="width" value="100%" class="col-span-2" />
    </div>
  </div>
</hlm-popover>
`;

/** popover: Default example. */
@Component({
  imports: [HlmPopoverImports, HlmButtonImports, HlmInputImports, HlmLabelImports],
  template: defaultTemplate,
})
class PopoverDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: PopoverDefaultDemo, code: defaultTemplate },
];
