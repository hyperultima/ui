import { Component, signal } from '@angular/core';
import { HlmCalendarImports } from '@hyperultima/ui/calendar';
import type { Demo } from '../common/registry/registry';

/** Template of the "Single date" example, rendered and shown as code. */
const singleDateTemplate = `
<div class="grid justify-items-center gap-2">
  <hlm-calendar [date]="date()" (dateChange)="date.set($event)" class="rounded-lg border" />
  <span class="text-muted-foreground text-sm">{{ date().toDateString() }}</span>
</div>
`;

/** calendar: Single date example. */
@Component({
  imports: [HlmCalendarImports],
  template: singleDateTemplate,
})
class CalendarSingleDateDemo {
  protected readonly date = signal(new Date());
}

export const demos: Demo[] = [
  { title: 'Single date', component: CalendarSingleDateDemo, code: singleDateTemplate },
];
