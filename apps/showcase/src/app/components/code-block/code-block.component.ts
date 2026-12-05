import { Component, input, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideCopy } from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';

/** A code sample with a copy button. */
@Component({
  selector: 'app-code-block',
  imports: [NgIcon, HlmButtonImports],
  providers: [provideIcons({ lucideCheck, lucideCopy })],
  template: `
    <div class="bg-muted/50 relative rounded-lg border">
      <button
        hlmBtn
        variant="ghost"
        size="icon-sm"
        class="absolute top-2 right-2"
        [attr.aria-label]="copied() ? 'Copied' : 'Copy code'"
        (click)="copy()"
      >
        <ng-icon [name]="copied() ? 'lucideCheck' : 'lucideCopy'" />
      </button>
      <pre class="code overflow-x-auto p-4 pr-12"><code>{{ code() }}</code></pre>
    </div>
  `,
})
export class CodeBlockComponent {
  readonly code = input.required<string>();
  protected readonly copied = signal(false);

  /** Copies the code and shows a tick for a moment. */
  async copy(): Promise<void> {
    await navigator.clipboard.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }
}
