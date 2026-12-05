import { Component } from '@angular/core';
import { HlmTextareaImports } from '@hyperultima/ui/textarea';
import { HlmLabelImports } from '@hyperultima/ui/label';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="grid w-full max-w-sm gap-2">
  <label hlmLabel for="message">Message</label>
  <textarea hlmTextarea id="message" placeholder="Type your message"></textarea>
</div>
`;

/** textarea: Default example. */
@Component({
  imports: [HlmTextareaImports, HlmLabelImports],
  template: defaultTemplate,
})
class TextareaDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: TextareaDefaultDemo, code: defaultTemplate },
];
