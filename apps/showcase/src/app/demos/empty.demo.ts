import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideRouter } from '@ng-icons/lucide';
import { HlmEmptyImports } from '@hyperultima/ui/empty';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div hlmEmpty class="w-full max-w-md border">
  <div hlmEmptyHeader>
    <div hlmEmptyMedia variant="icon"><ng-icon name="lucideRouter" /></div>
    <div hlmEmptyTitle>No routers yet</div>
    <div hlmEmptyDescription>Add your first router to start managing guest Wi-Fi.</div>
  </div>
  <div hlmEmptyContent>
    <button hlmBtn>Add router</button>
  </div>
</div>
`;

/** empty: Default example. */
@Component({
  imports: [NgIcon, HlmEmptyImports, HlmButtonImports],
  providers: [provideIcons({ lucideRouter })],
  template: defaultTemplate,
})
class EmptyDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: EmptyDefaultDemo, code: defaultTemplate },
];
