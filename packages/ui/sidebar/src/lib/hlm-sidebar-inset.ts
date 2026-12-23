import { Directive, inject } from '@angular/core';
import { classes } from '@hyperultima/ui/utils';
import { HlmSidebarService } from './hlm-sidebar.service';

/**
 * The page area beside the sidebar. Kit addition, for the `floating` sidebar variant
 * (the default; set with `provideHlmSidebarConfig({ variant })`; the `sidebar` variant keeps
 * Spartan's plain page area): it is exactly as tall as the window
 * and does not scroll itself. Its direct `<header>` (the top bar) is a floating card,
 * and the element right after it (the routed page, usually `.page-view`, see the page
 * transition in `styles/theme.css`) is a second card that fills the rest and scrolls
 * inside, to match the floating sidebar, whatever classes the app gives them. The
 * backdrop behind the cards is tinted by the sidebar wrapper. The cards keep 0.5rem
 * from the top, right and bottom edges and from the sidebar card (the floating sidebar
 * already leaves that much), and from the left edge when there is no sidebar beside
 * them (phones, a collapsed sidebar).
 *
 * The `inset` variant is one rounded panel with 0.5rem around it that is window-high minus
 * those margins, clips its corners (so the top bar's square background cannot poke out) and
 * scrolls the page inside it, so nothing scrolls past the margins. On phones, where the
 * sidebar is a sheet, both variants scroll the window as usual.
 */
@Directive({
  selector: 'main[hlmSidebarInset]',
  exportAs: 'hlmSidebarInset',
  host: { 'data-slot': 'sidebar-inset' },
})
export class HlmSidebarInset {
  private readonly _sidebar = inject(HlmSidebarService);

  constructor() {
    classes(() =>
      this._sidebar.variant() === 'floating'
        ? // Card layout: window-high, the header and the page are cards, the page scrolls inside
          'relative flex h-svh min-h-0 w-full flex-1 flex-col overflow-hidden bg-transparent [&>header]:bg-card/90 [&>header]:top-2 [&>header]:me-2 [&>header]:mt-2 [&>header]:rounded-xl [&>header]:border [&>header]:shadow-sm max-md:[&>header]:ms-2 md:peer-data-[state=collapsed]:[&>header]:ms-2 [&>header+*]:bg-card [&>header+*]:me-2 [&>header+*]:my-2 [&>header+*]:w-auto [&>header+*]:min-h-0 [&>header+*]:flex-1 [&>header+*]:overflow-y-auto [&>header+*]:rounded-xl [&>header+*]:border [&>header+*]:shadow-sm max-md:[&>header+*]:ms-2 md:peer-data-[state=collapsed]:[&>header+*]:ms-2'
        : 'bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ms-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ms-2 relative flex w-full flex-1 flex-col md:peer-data-[variant=inset]:h-[calc(100svh-(--spacing(4)))] md:peer-data-[variant=inset]:min-h-0 md:peer-data-[variant=inset]:overflow-hidden md:peer-data-[variant=inset]:[&>header+*]:min-h-0 md:peer-data-[variant=inset]:[&>header+*]:flex-1 md:peer-data-[variant=inset]:[&>header+*]:overflow-y-auto',
    );
  }
}
