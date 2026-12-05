import { Component, signal } from '@angular/core';
import { HlmDatePickerImports } from '@hyperultima/ui/date-picker';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="grid w-64 gap-2">
  <hlm-date-picker [date]="date()" (dateChange)="date.set($event ?? undefined)">
    <hlm-date-picker-trigger class="w-full">Pick a date</hlm-date-picker-trigger>
  </hlm-date-picker>
  <span class="text-muted-foreground text-sm">
    {{ date() ? date()!.toDateString() : 'No date picked' }}
  </span>
</div>
`;

/** date-picker: Default example. */
@Component({
  imports: [HlmDatePickerImports],
  template: defaultTemplate,
})
class DatePickerDefaultDemo {
  protected readonly date = signal<Date | undefined>(undefined);
}

export const demos: Demo[] = [
  { title: 'Default', component: DatePickerDefaultDemo, code: defaultTemplate },
];
