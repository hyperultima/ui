import { Component } from '@angular/core';
import { HlmTabsImports } from '@hyperultima/ui/tabs';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-tabs tab="account" class="w-full max-w-md">
  <hlm-tabs-list aria-label="Settings">
    <button hlmTabsTrigger="account">Account</button>
    <button hlmTabsTrigger="password">Password</button>
  </hlm-tabs-list>
  <div hlmTabsContent="account" class="text-sm">Change your account details here.</div>
  <div hlmTabsContent="password" class="text-sm">Change your password here.</div>
</hlm-tabs>
`;

/** tabs: Default example. */
@Component({
  imports: [HlmTabsImports],
  template: defaultTemplate,
})
class TabsDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: TabsDefaultDemo, code: defaultTemplate },
];
