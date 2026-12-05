import { Component } from '@angular/core';
import { HlmCardImports } from '@hyperultima/ui/card';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmInputImports } from '@hyperultima/ui/input';
import { HlmLabelImports } from '@hyperultima/ui/label';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<section hlmCard class="w-full max-w-sm">
  <div hlmCardHeader>
    <h3 hlmCardTitle>Log in to your account</h3>
    <p hlmCardDescription>Enter your email below.</p>
    <div hlmCardAction><button hlmBtn variant="link">Sign up</button></div>
  </div>
  <div hlmCardContent class="grid gap-2">
    <label hlmLabel for="card-email">Email</label>
    <input hlmInput id="card-email" type="email" placeholder="name@example.com" />
  </div>
  <div hlmCardFooter>
    <button hlmBtn class="w-full">Log in</button>
  </div>
</section>
`;

/** card: Default example. */
@Component({
  imports: [HlmCardImports, HlmButtonImports, HlmInputImports, HlmLabelImports],
  template: defaultTemplate,
})
class CardDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: CardDefaultDemo, code: defaultTemplate },
];
