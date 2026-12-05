import { Component } from '@angular/core';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<button hlmBtn variant="outline" (click)="show()">Show toast</button>
<button hlmBtn variant="outline" (click)="success()">Success</button>
`;

const defaultTemplateScript = `
// Once, in the app's root template: <hlm-toaster />
import { toast } from '@spartan-ng/brain/sonner';

toast('Tenant has been created', { description: 'Linked to the "acme" organization.' });
toast.success('Settings saved');
`;

/** sonner: Default example. */
@Component({
  imports: [HlmButtonImports],
  template: defaultTemplate,
})
class SonnerDefaultDemo {
  /** Plain toast with a description and an action. */
  show(): void {
    toast('Tenant has been created', {
      description: 'Linked to the "acme" organization.',
      action: { label: 'Undo', onClick: () => undefined },
    });
  }

  /** Success variant. */
  success(): void {
    toast.success('Settings saved');
  }
}

export const demos: Demo[] = [
  {
    title: 'Default',
    component: SonnerDefaultDemo,
    code: defaultTemplate,
    script: defaultTemplateScript,
  },
];
