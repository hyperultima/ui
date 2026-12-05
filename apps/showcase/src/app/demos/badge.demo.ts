import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBadgeCheck } from '@ng-icons/lucide';
import { HlmBadgeImports } from '@hyperultima/ui/badge';
import type { Demo } from '../common/registry/registry';

/** Template of the "Variants" example, rendered and shown as code. */
const variantsTemplate = `
<span hlmBadge>Default</span>
<span hlmBadge variant="secondary">Secondary</span>
<span hlmBadge variant="outline">Outline</span>
<span hlmBadge variant="destructive">Destructive</span>
<span hlmBadge variant="secondary"><ng-icon name="lucideBadgeCheck" /> Verified</span>
`;

/** badge: Variants example. */
@Component({
  imports: [NgIcon, HlmBadgeImports],
  providers: [provideIcons({ lucideBadgeCheck })],
  template: variantsTemplate,
})
class BadgeVariantsDemo {}

export const demos: Demo[] = [
  { title: 'Variants', component: BadgeVariantsDemo, code: variantsTemplate },
];
