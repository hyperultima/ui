import { Component } from '@angular/core';
import { HlmSheetImports } from '@hyperultima/ui/sheet';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Sides" example, rendered and shown as code. */
const sidesTemplate = `
@for (side of sides; track side) {
  <hlm-sheet [side]="side">
    <button hlmSheetTrigger hlmBtn variant="outline" class="capitalize">{{ side }}</button>
    <hlm-sheet-content *hlmSheetPortal>
      <hlm-sheet-header>
        <h3 hlmSheetTitle>Filters</h3>
        <p hlmSheetDescription>A sheet slides in from the {{ side }}.</p>
      </hlm-sheet-header>
      <hlm-sheet-footer>
        <button hlmBtn hlmSheetClose>Done</button>
      </hlm-sheet-footer>
    </hlm-sheet-content>
  </hlm-sheet>
}
`;

/** sheet: Sides example. */
@Component({
  imports: [HlmSheetImports, HlmButtonImports],
  template: sidesTemplate,
})
class SheetSidesDemo {
  protected readonly sides = ['top', 'right', 'bottom', 'left'] as const;
}

export const demos: Demo[] = [{ title: 'Sides', component: SheetSidesDemo, code: sidesTemplate }];
