import { Directive, input } from '@angular/core';
import { classes } from '@hyperultima/ui/utils';
import { injectHlmSidebarConfig } from './hlm-sidebar.token';

@Directive({
  selector: '[hlmSidebarWrapper],hlm-sidebar-wrapper',
  exportAs: 'hlmSidebarWrapper',
  host: {
    'data-slot': 'sidebar-wrapper',
    '[style.--sidebar-width]': 'sidebarWidth()',
    '[style.--sidebar-width-icon]': 'sidebarWidthIcon()',
  },
})
export class HlmSidebarWrapper {
  private readonly _config = injectHlmSidebarConfig();

  public readonly sidebarWidth = input<string>(this._config.sidebarWidth);
  public readonly sidebarWidthIcon = input<string>(this._config.sidebarWidthIcon);

  constructor() {
    classes(
      () => 'group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar has-data-[variant=floating]:bg-muted/60 dark:has-data-[variant=floating]:bg-transparent flex min-h-svh w-full',
    );
  }
}
