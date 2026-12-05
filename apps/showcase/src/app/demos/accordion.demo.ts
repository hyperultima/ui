import { Component } from '@angular/core';
import { HlmAccordionImports } from '@hyperultima/ui/accordion';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div hlmAccordion class="w-full max-w-md">
  @for (item of items; track item.q) {
    <div hlmAccordionItem>
      <hlm-accordion-trigger>{{ item.q }}</hlm-accordion-trigger>
      <hlm-accordion-content>{{ item.a }}</hlm-accordion-content>
    </div>
  }
</div>
`;

/** accordion: Default example. */
@Component({
  imports: [HlmAccordionImports],
  template: defaultTemplate,
})
class AccordionDefaultDemo {
  protected readonly items = [
    { q: 'Is it accessible?', a: 'Yes. It follows the WAI-ARIA accordion pattern.' },
    { q: 'Is it styled?', a: 'Yes. It uses the @hyperultima/ui theme tokens.' },
    { q: 'Can several be open?', a: 'Set type="multiple" on the accordion.' },
  ];
}

export const demos: Demo[] = [
  { title: 'Default', component: AccordionDefaultDemo, code: defaultTemplate },
];
