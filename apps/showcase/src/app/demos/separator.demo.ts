import { Component } from '@angular/core';
import { HlmSeparatorImports } from '@hyperultima/ui/separator';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="w-full max-w-sm">
  <p class="text-sm font-medium">@hyperultima/ui</p>
  <p class="text-muted-foreground text-sm">Shared components for every app.</p>
  <hlm-separator class="my-4" />
  <div class="flex h-5 items-center gap-4 text-sm">
    <span>Docs</span>
    <hlm-separator orientation="vertical" />
    <span>Source</span>
    <hlm-separator orientation="vertical" />
    <span>Changelog</span>
  </div>
</div>
`;

/** separator: Default example. */
@Component({
  imports: [HlmSeparatorImports],
  template: defaultTemplate,
})
class SeparatorDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: SeparatorDefaultDemo, code: defaultTemplate },
];
