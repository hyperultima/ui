import { Component, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBlocks, lucideBookOpen, lucideLayoutGrid, lucideSearch } from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmCommandImports } from '@hyperultima/ui/command';
import { HlmKbdImports } from '@hyperultima/ui/kbd';
import { CATEGORIES, COMPONENTS } from '../../common/registry/registry';

/**
 * Top bar search: a field (an icon on phones) that opens the command palette to jump to
 * a page or any component, grouped by category like the sidebar. Ctrl / ⌘ K opens it from
 * anywhere.
 */
@Component({
  selector: 'app-command-palette',
  imports: [NgIcon, HlmButtonImports, HlmCommandImports, HlmKbdImports],
  providers: [provideIcons({ lucideBlocks, lucideBookOpen, lucideLayoutGrid, lucideSearch })],
  host: { '(document:keydown)': 'onKey($event)' },
  template: `
    <button
      hlmBtn
      variant="outline"
      size="sm"
      class="text-muted-foreground hidden w-56 justify-between font-normal md:inline-flex lg:w-72"
      (click)="open.set(true)"
    >
      <span class="flex items-center gap-2"><ng-icon name="lucideSearch" /> Find a component…</span>
      <kbd hlmKbdGroup
        ><kbd hlmKbd>{{ mod }}</kbd
        ><kbd hlmKbd>K</kbd></kbd
      >
    </button>
    <button
      hlmBtn
      variant="ghost"
      size="icon"
      class="md:hidden"
      aria-label="Find a component"
      (click)="open.set(true)"
    >
      <ng-icon name="lucideSearch" />
    </button>

    <!-- Fixed size: filtering must not resize (and re-centre) the dialog -->
    <hlm-command-dialog
      dialogContentClass="w-[calc(100vw-2rem)] sm:w-lg"
      [state]="open() ? 'open' : 'closed'"
      (stateChange)="open.set($event === 'open')"
    >
      <hlm-command [(search)]="query">
        <hlm-command-input placeholder="Find a component or page…" />
        <hlm-command-list class="h-80 max-h-80">
          <div *hlmCommandEmptyState hlmCommandEmpty>No component found.</div>
          <hlm-command-group>
            <hlm-command-group-label>Pages</hlm-command-group-label>
            <button hlmCommandItem value="Components overview home" (selected)="go('/')">
              <ng-icon name="lucideLayoutGrid" /> Components
            </button>
            <button
              hlmCommandItem
              value="Getting started install"
              (selected)="go('/getting-started')"
            >
              <ng-icon name="lucideBookOpen" /> Getting started
            </button>
          </hlm-command-group>
          @for (g of groups; track g.category) {
            <hlm-command-group>
              <hlm-command-group-label>{{ g.category }}</hlm-command-group-label>
              @for (c of g.items; track c.slug) {
                <button
                  hlmCommandItem
                  [value]="c.name + ' ' + c.slug"
                  (selected)="go('/components/' + c.slug)"
                >
                  <ng-icon name="lucideBlocks" /> {{ c.name }}
                </button>
              }
            </hlm-command-group>
          }
        </hlm-command-list>
      </hlm-command>
    </hlm-command-dialog>
  `,
})
export class CommandPaletteComponent {
  private readonly _router = inject(Router);
  protected readonly open = signal(false);
  protected readonly query = signal('');
  /** Every opening starts with an empty search (the dialog keeps its content between openings). */
  private readonly _clearSearch = effect(() => {
    if (this.open()) this.query.set('');
  });
  /** Components by category, in sidebar order. */
  protected readonly groups = CATEGORIES.map((category) => ({
    category,
    items: COMPONENTS.filter((c) => c.category === category),
  }));
  /** Shortcut key shown in the field. */
  protected readonly mod = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘' : 'Ctrl';

  /** Ctrl / ⌘ K toggles the palette. */
  onKey(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.open.update((o) => !o);
    }
  }

  /** Closes the palette and navigates. */
  go(url: string) {
    this.open.set(false);
    void this._router.navigateByUrl(url);
  }
}
