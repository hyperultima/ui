import { Component } from '@angular/core';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "App layout" example, rendered and shown as code. */
const appLayoutTemplate = `
<!-- The navigation on the left of this page is the sidebar. -->
<div hlmSidebarWrapper>
  <hlm-sidebar>
    <hlm-sidebar-header>App name</hlm-sidebar-header>
    <hlm-sidebar-content>
      <div hlmSidebarGroup>
        <div hlmSidebarGroupLabel>Manage</div>
        <div hlmSidebarGroupContent>
          <ul hlmSidebarMenu>
            <li hlmSidebarMenuItem>
              <a hlmSidebarMenuButton routerLink="/devices">Devices</a>
            </li>
          </ul>
        </div>
      </div>
    </hlm-sidebar-content>
    <hlm-sidebar-footer>User menu</hlm-sidebar-footer>
  </hlm-sidebar>
  <main hlmSidebarInset>
    <button hlmSidebarTrigger><span class="sr-only">Toggle sidebar</span></button>
    <router-outlet />
  </main>
</div>
`;

/** sidebar: App layout example. */
@Component({
  imports: [HlmButtonImports],
  template: `<p class="text-muted-foreground max-w-md text-center text-sm">
    The navigation on the left of this page is the sidebar. Use this layout once, in the app's root
    component; see the code tab.
  </p>`,
})
class SidebarAppLayoutDemo {}

export const demos: Demo[] = [
  { title: 'App layout', component: SidebarAppLayoutDemo, code: appLayoutTemplate },
];
