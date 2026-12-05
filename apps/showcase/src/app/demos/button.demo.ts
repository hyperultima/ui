import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMail, lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Variants" example, rendered and shown as code. */
const variantsTemplate = `
<button hlmBtn>Default</button>
<button hlmBtn variant="secondary">Secondary</button>
<button hlmBtn variant="outline">Outline</button>
<button hlmBtn variant="ghost">Ghost</button>
<button hlmBtn variant="destructive">Destructive</button>
<button hlmBtn variant="link">Link</button>
`;

/** button: Variants example. */
@Component({
  imports: [HlmButtonImports],
  providers: [provideIcons({ lucideMail, lucidePlus })],
  template: variantsTemplate,
})
class ButtonVariantsDemo {}

/** Template of the "Sizes and icons" example, rendered and shown as code. */
const sizesAndIconsTemplate = `
<button hlmBtn size="xs">Extra small</button>
<button hlmBtn size="sm">Small</button>
<button hlmBtn>Default</button>
<button hlmBtn size="lg">Large</button>
<button hlmBtn size="icon" variant="outline" aria-label="Add">
  <ng-icon name="lucidePlus" />
</button>
<button hlmBtn variant="outline"><ng-icon name="lucideMail" /> Email</button>
<button hlmBtn disabled>Disabled</button>
`;

/** button: Sizes and icons example. */
@Component({
  imports: [NgIcon, HlmButtonImports],
  providers: [provideIcons({ lucideMail, lucidePlus })],
  template: sizesAndIconsTemplate,
})
class ButtonSizesAndIconsDemo {}

export const demos: Demo[] = [
  { title: 'Variants', component: ButtonVariantsDemo, code: variantsTemplate },
  { title: 'Sizes and icons', component: ButtonSizesAndIconsDemo, code: sizesAndIconsTemplate },
];
