import { Directive } from '@angular/core';
import { classes } from '@hyperultima/ui/utils';

@Directive({
  selector: 'ul[hlmPaginationContent]',
  exportAs: 'hlmPaginationContent',
  host: { 'data-slot': 'pagination-content' },
})
export class HlmPaginationContent {
  constructor() {
    classes(() => 'gap-0.5 flex items-center');
  }
}
