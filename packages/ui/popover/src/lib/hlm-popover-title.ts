import { Directive } from '@angular/core';
import { classes } from '@hyperultima/ui/utils';

@Directive({
  selector: '[hlmPopoverTitle]',
  exportAs: 'hlmPopoverTitle',
  host: { 'data-slot': 'popover-title' },
})
export class HlmPopoverTitle {
  constructor() {
    classes(() => 'font-medium');
  }
}
