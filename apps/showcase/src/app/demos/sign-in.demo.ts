import { Component, signal } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideKeyRound, lucideLayers, lucideShieldCheck } from '@ng-icons/lucide';
import { HlmSignInImports } from '@hyperultima/ui/sign-in';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div class="overflow-hidden rounded-xl border">
  <hlm-sign-in
    appName="Acme"
    headline="Everything your team runs, in one place"
    tagline="One account for every app. Your organization decides who sees what."
    [features]="features"
    footnote="© Acme Inc."
    description="Use your company account. We send you back here once you are in."
    [links]="links"
    [loading]="loading()"
    (signIn)="signIn()"
  />
</div>
`;

const defaultScript = `
// The icons named in features are your app's (provideIcons)
features = [
  { icon: 'lucideKeyRound', title: 'Single sign-on', description: 'One account for every app.' },
  { icon: 'lucideLayers', title: 'Organizations', description: 'Switch between teams in a click.' },
  { icon: 'lucideShieldCheck', title: 'Secure by default', description: 'Two-step sign-in and audit logs.' },
];
links = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Help', href: 'https://help.example.com', newTab: true },
];

// Disable the button while the browser is on its way to the provider
signIn() {
  this.loading.set(true);
  this.oauth.initCodeFlow();
}
`;

/** sign-in: Default example (the button shows its loading state for 2 s). */
@Component({
  imports: [HlmSignInImports],
  providers: [provideIcons({ lucideKeyRound, lucideLayers, lucideShieldCheck })],
  template: defaultTemplate,
})
class SignInDefaultDemo {
  readonly loading = signal(false);
  readonly features = [
    { icon: 'lucideKeyRound', title: 'Single sign-on', description: 'One account for every app.' },
    {
      icon: 'lucideLayers',
      title: 'Organizations',
      description: 'Switch between teams in a click.',
    },
    {
      icon: 'lucideShieldCheck',
      title: 'Secure by default',
      description: 'Two-step sign-in and audit logs.',
    },
  ];
  readonly links = [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Help', href: '#' },
  ];

  /** Shows the loading state, as a real redirect would. */
  signIn(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2000);
  }
}

export const demos: Demo[] = [
  {
    title: 'Default',
    component: SignInDefaultDemo,
    code: defaultTemplate,
    script: defaultScript,
  },
];
