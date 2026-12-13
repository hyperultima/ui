import { Component } from '@angular/core';
import { HlmKbdImports } from '@hyperultima/ui/kbd';
import type { Demo } from '../common/registry/registry';

/** Template of the "Shortcut" example, rendered and shown as code. */
const shortcutTemplate = `
<p class="text-muted-foreground flex items-center gap-2 text-sm">
  Open the command palette with
  <kbd hlmKbdGroup><kbd hlmKbd>⌘</kbd><kbd hlmKbd>K</kbd></kbd>
  or <kbd hlmKbdGroup><kbd hlmKbd>Ctrl</kbd><kbd hlmKbd>K</kbd></kbd>
</p>
`;

/** kbd: Shortcut example. */
@Component({
  imports: [HlmKbdImports],
  template: shortcutTemplate,
})
class KbdShortcutDemo {}

export const demos: Demo[] = [
  { title: 'Shortcut', component: KbdShortcutDemo, code: shortcutTemplate },
];
