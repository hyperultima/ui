import { Component } from '@angular/core';
import { HlmSkeletonImports } from '@hyperultima/ui/skeleton';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="flex items-center gap-4">
  <hlm-skeleton class="size-12 rounded-full" />
  <div class="grid gap-2">
    <hlm-skeleton class="h-4 w-56" />
    <hlm-skeleton class="h-4 w-40" />
  </div>
</div>
`;

/** skeleton: Default example. */
@Component({
  imports: [HlmSkeletonImports],
  template: defaultTemplate,
})
class SkeletonDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: SkeletonDefaultDemo, code: defaultTemplate },
];
