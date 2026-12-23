import { isPlatformBrowser } from '@angular/common';
import { DestroyRef, Directive, ElementRef, inject, PLATFORM_ID } from '@angular/core';
import { classes } from '@hyperultima/ui/utils';

/** Menu and sub-menu buttons that are the current page */
const ACTIVE =
  '[data-slot="sidebar-menu-button"][data-active="true"], [data-slot="sidebar-menu-sub-button"][data-active="true"]';

/**
 * The kit's own addition to the sidebar content (not Spartan code; it is added
 * to `HlmSidebarContent` as a host directive). The active menu entry's
 * background is one highlight that slides from the old entry to the new one
 * instead of jumping, so every app that uses `hlm-sidebar-content` gets it
 * without changes.
 *
 * It keeps a single absolutely positioned element behind the menu and, when an
 * entry becomes active, folds open or the layout changes, eases that element's
 * position and size to the active entry. The first placement is not animated,
 * the highlight is hidden while no entry is active, and `prefers-reduced-motion`
 * turns the slide off. Entries get a transparent active background so only the
 * highlight shows.
 */
@Directive({
  selector: '[hlmSidebarHighlight]',
  exportAs: 'hlmSidebarHighlight',
})
export class HlmSidebarHighlight {
  private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private _frame = 0;
  private _placed = false;
  private readonly _pill: HTMLElement | null = null;

  constructor() {
    classes(
      () =>
        'relative isolate [&_[data-slot=sidebar-menu-button][data-active=true]]:bg-transparent [&_[data-slot=sidebar-menu-sub-button][data-active=true]]:bg-transparent',
    );
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    const pill = document.createElement('span');
    pill.setAttribute('aria-hidden', 'true');
    pill.dataset['slot'] = 'sidebar-highlight';
    pill.className =
      'bg-sidebar-accent pointer-events-none absolute top-0 left-0 -z-10 rounded-md opacity-0 transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none';
    this._host.prepend(pill);
    this._pill = pill;

    // Entries change their active state, appear (menus filtered by permission) or fold open and shut
    const mutations = new MutationObserver(() => this.schedule());
    mutations.observe(this._host, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-active', 'data-state', 'hidden'],
    });
    const resizes = new ResizeObserver(() => this.schedule());
    resizes.observe(this._host);
    this.schedule();

    inject(DestroyRef).onDestroy(() => {
      mutations.disconnect();
      resizes.disconnect();
      cancelAnimationFrame(this._frame);
      pill.remove();
    });
  }

  /** Places the highlight once per frame, however many changes arrived */
  private schedule() {
    cancelAnimationFrame(this._frame);
    this._frame = requestAnimationFrame(() => this.place());
  }

  /**
   * Moves the highlight behind the active entry. Positions are measured against
   * the scrolling host and shifted by its scroll offset, so the highlight scrolls
   * with the menu.
   */
  private place() {
    const pill = this._pill;
    if (!pill) return;
    const active = this._host.querySelector<HTMLElement>(ACTIVE);
    if (!active || active.offsetParent === null) {
      pill.style.opacity = '0';
      return;
    }
    const host = this._host.getBoundingClientRect();
    const box = active.getBoundingClientRect();
    if (!this._placed) pill.style.transition = 'none';
    pill.style.width = `${box.width}px`;
    pill.style.height = `${box.height}px`;
    pill.style.transform = `translate(${box.left - host.left + this._host.scrollLeft}px, ${box.top - host.top + this._host.scrollTop}px)`;
    pill.style.opacity = '1';
    if (!this._placed) {
      void pill.offsetWidth;
      pill.style.transition = '';
      this._placed = true;
    }
  }
}
