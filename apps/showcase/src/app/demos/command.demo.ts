import { Component, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideCalendar,
  lucideCreditCard,
  lucideLayoutDashboard,
  lucideSearch,
  lucideSettings,
  lucideUser,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmCommandImports } from '@hyperultima/ui/command';
import { HlmKbdImports } from '@hyperultima/ui/kbd';
import type { Demo } from '../common/registry/registry';

/** Template of the "Inline" example, rendered and shown as code. */
const inlineTemplate = `
<hlm-command class="w-full max-w-sm rounded-lg border">
  <hlm-command-input placeholder="Type a command or search…" />
  <hlm-command-list>
    <div *hlmCommandEmptyState hlmCommandEmpty>No results found.</div>
    <hlm-command-group>
      <hlm-command-group-label>Suggestions</hlm-command-group-label>
      <button hlmCommandItem value="Calendar"><ng-icon name="lucideCalendar" /> Calendar</button>
      <button hlmCommandItem value="Dashboard"><ng-icon name="lucideLayoutDashboard" /> Dashboard</button>
    </hlm-command-group>
    <hlm-command-separator />
    <hlm-command-group>
      <hlm-command-group-label>Settings</hlm-command-group-label>
      <button hlmCommandItem value="Profile">
        <ng-icon name="lucideUser" /> Profile <hlm-command-shortcut>⌘P</hlm-command-shortcut>
      </button>
      <button hlmCommandItem value="Billing">
        <ng-icon name="lucideCreditCard" /> Billing <hlm-command-shortcut>⌘B</hlm-command-shortcut>
      </button>
    </hlm-command-group>
  </hlm-command-list>
</hlm-command>
`;

/** command: Inline example. */
@Component({
  imports: [NgIcon, HlmCommandImports],
  providers: [
    provideIcons({ lucideCalendar, lucideCreditCard, lucideLayoutDashboard, lucideUser }),
  ],
  template: inlineTemplate,
})
class CommandInlineDemo {}

/** Template of the "Palette" example, rendered and shown as code. */
const paletteTemplate = `
<button hlmBtn variant="outline" class="text-muted-foreground w-64 justify-between" (click)="open.set(true)">
  <span class="flex items-center gap-2"><ng-icon name="lucideSearch" /> Search…</span>
  <kbd hlmKbdGroup><kbd hlmKbd>⌘</kbd><kbd hlmKbd>K</kbd></kbd>
</button>

<hlm-command-dialog [state]="open() ? 'open' : 'closed'" (stateChange)="open.set($event === 'open')">
  <hlm-command>
    <hlm-command-input placeholder="Go to…" />
    <hlm-command-list>
      <div *hlmCommandEmptyState hlmCommandEmpty>No results found.</div>
      <hlm-command-group>
        <hlm-command-group-label>Pages</hlm-command-group-label>
        <button hlmCommandItem value="Dashboard" (selected)="open.set(false)">
          <ng-icon name="lucideLayoutDashboard" /> Dashboard
        </button>
        <button hlmCommandItem value="Settings" (selected)="open.set(false)">
          <ng-icon name="lucideSettings" /> Settings
        </button>
      </hlm-command-group>
    </hlm-command-list>
  </hlm-command>
</hlm-command-dialog>
`;

/** TypeScript of the "Palette" example: Ctrl / ⌘ K opens it. */
const paletteScript = `
host: { '(document:keydown)': 'onKey($event)' }

readonly open = signal(false);

onKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    this.open.update((o) => !o);
  }
}
`;

/** command: Palette example (dialog, opened with a button or Ctrl / ⌘ K). */
@Component({
  imports: [NgIcon, HlmButtonImports, HlmCommandImports, HlmKbdImports],
  providers: [provideIcons({ lucideLayoutDashboard, lucideSearch, lucideSettings })],
  host: { '(document:keydown)': 'onKey($event)' },
  template: paletteTemplate,
})
class CommandPaletteDemo {
  protected readonly open = signal(false);

  /** Toggles the palette on Ctrl / ⌘ K. */
  protected onKey(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.open.update((o) => !o);
    }
  }
}

export const demos: Demo[] = [
  { title: 'Inline', component: CommandInlineDemo, code: inlineTemplate },
  { title: 'Palette', component: CommandPaletteDemo, code: paletteTemplate, script: paletteScript },
];
