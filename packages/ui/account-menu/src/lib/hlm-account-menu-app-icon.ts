import { Directive, inject, TemplateRef } from '@angular/core';
import type { AccountApp } from './account-menu.types';

/** Template context of {@link HlmAccountMenuAppIcon}: `let-app` is the app. */
export interface HlmAccountMenuAppIconContext {
  $implicit: AccountApp;
}

/**
 * Custom icon for each app in the grid, replacing the image / letter tile:
 *
 * ```html
 * <hlm-account-menu …>
 *   <ng-template hlmAccountMenuAppIcon let-app>
 *     <my-icon [name]="app.id" />
 *   </ng-template>
 * </hlm-account-menu>
 * ```
 */
@Directive({ selector: 'ng-template[hlmAccountMenuAppIcon]' })
export class HlmAccountMenuAppIcon {
  readonly template = inject<TemplateRef<HlmAccountMenuAppIconContext>>(TemplateRef);

  /** Types `let-app` in the template */
  static ngTemplateContextGuard(
    _dir: HlmAccountMenuAppIcon,
    ctx: unknown,
  ): ctx is HlmAccountMenuAppIconContext {
    return true;
  }
}
