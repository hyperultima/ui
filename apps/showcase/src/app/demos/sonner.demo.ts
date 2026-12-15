import { Component } from '@angular/core';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<button hlmBtn variant="outline" (click)="success()">Success</button>
<button hlmBtn variant="outline" (click)="info()">Info</button>
<button hlmBtn variant="outline" (click)="warning()">Warning</button>
<button hlmBtn variant="outline" (click)="error()">Error</button>
`;

const defaultTemplateScript = `
// Once, in the app's root template: <hlm-toaster />
import { toast } from '@spartan-ng/brain/sonner';

// Always pick the kind: each one shows its icon. A plain toast() has none.
toast.success('Tenant has been created', { description: 'Linked to the "acme" organization.' });
toast.info('A new version is ready');
toast.warning('The draft changed while you were away');
toast.error('Could not reach the server');
`;

/** sonner: Default example. */
@Component({
  imports: [HlmButtonImports],
  template: defaultTemplate,
})
class SonnerDefaultDemo {
  /** Success: something the user did worked (tick icon). */
  success(): void {
    toast.success('Tenant has been created', {
      description: 'Linked to the "acme" organization.',
      action: { label: 'Undo', onClick: () => undefined },
    });
  }

  /** Info: news that needs no action (info icon). */
  info(): void {
    toast.info('A new version is ready', { description: 'Reload to use it.' });
  }

  /** Warning: it worked, but something needs attention (triangle icon). */
  warning(): void {
    toast.warning('The draft changed while you were away', {
      description: 'Your copy was kept as a version.',
    });
  }

  /** Error: it failed (stop icon). */
  error(): void {
    toast.error('Could not reach the server', { description: 'Request id 7f3a…' });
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
