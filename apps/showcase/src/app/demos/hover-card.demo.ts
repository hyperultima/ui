import { Component } from '@angular/core';
import { HlmHoverCardImports } from '@hyperultima/ui/hover-card';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-hover-card>
  <a hlmBtn variant="link" hlmHoverCardTrigger href="https://www.spartan.ng" target="_blank">
    &#64;spartan-ng
  </a>
  <hlm-hover-card-content *hlmHoverCardPortal class="w-72">
    <p class="text-sm font-semibold">spartan/ui</p>
    <p class="text-muted-foreground text-sm">
      Accessible Angular primitives (brain) with Tailwind styles (helm).
    </p>
  </hlm-hover-card-content>
</hlm-hover-card>
`;

/** hover-card: Default example. */
@Component({
  imports: [HlmHoverCardImports, HlmButtonImports],
  template: defaultTemplate,
})
class HoverCardDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: HoverCardDefaultDemo, code: defaultTemplate },
];
