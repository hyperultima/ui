import { Component, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCopy, lucideSave, lucideTrash2 } from '@ng-icons/lucide';
import { HlmActionButtonImports } from '@hyperultima/ui/action-button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Request" example, rendered and shown as code. */
const requestTemplate = `
<button hlmActionBtn [loading]="saving()" (click)="save()">
  <ng-icon name="lucideSave" />
  Save changes
</button>
`;

const requestScript = `
saving = signal(false);

async save() {
  this.saving.set(true);
  try {
    await firstValueFrom(this.http.post('/api/things', body));
  } finally {
    this.saving.set(false); // the tick shows now, then the button is back
  }
}

// Request failed: set [failed]="failed()" together with the end of loading to skip the tick
`;

/** Template of the "Icon button, with request" example. */
const iconRequestTemplate = `
<button hlmActionBtn variant="outline" size="icon" aria-label="Delete"
  [loading]="deleting()" (click)="remove()">
  <ng-icon name="lucideTrash2" />
</button>
`;

const iconRequestScript = `
deleting = signal(false);
failed = signal(false);

remove() {
  this.failed.set(false);
  this.deleting.set(true);
  this.http.delete('/api/things/1').subscribe({
    next: () => this.deleting.set(false), // the tick replaces the icon, then it is back
    error: () => {
      this.failed.set(true); // [failed]="failed()": no tick
      this.deleting.set(false);
    },
  });
}

// One button per row: keep the running row's id instead of true,
// [loading]="deleting() === row.id", so only that row's button spins.
`;

/** Template of the "Without a request" example. */
const copyTemplate = `
<button hlmActionBtn #copy="hlmActionBtn" variant="outline" size="icon" aria-label="Copy"
  (click)="copy.confirm()">
  <ng-icon name="lucideCopy" />
</button>
`;

const copyScript = `
// Copy to clipboard: navigator.clipboard.writeText(text) then confirm() for the tick.
// Icon button: the same component with size="icon"; the spinner and tick replace the icon.
`;

/** action-button: request example; the "request" is a two second timer. */
@Component({
  imports: [HlmActionButtonImports, NgIcon],
  providers: [provideIcons({ lucideSave })],
  template: requestTemplate,
})
class ActionButtonRequestDemo {
  protected readonly saving = signal(false);

  /** Pretends to call an API for two seconds. */
  protected save() {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 2000);
  }
}

/** action-button: icon button whose "request" is a two second timer. */
@Component({
  imports: [HlmActionButtonImports, NgIcon],
  providers: [provideIcons({ lucideTrash2 })],
  template: iconRequestTemplate,
})
class ActionButtonIconRequestDemo {
  protected readonly deleting = signal(false);

  /** Pretends to call an API for two seconds. */
  protected remove() {
    this.deleting.set(true);
    setTimeout(() => this.deleting.set(false), 2000);
  }
}

/** action-button: no request, the tick only. */
@Component({
  imports: [HlmActionButtonImports, NgIcon],
  providers: [provideIcons({ lucideCopy })],
  template: copyTemplate,
})
class ActionButtonCopyDemo {}

export const demos: Demo[] = [
  {
    title: 'Request',
    component: ActionButtonRequestDemo,
    code: requestTemplate,
    script: requestScript,
  },
  {
    title: 'Icon button, with request',
    component: ActionButtonIconRequestDemo,
    code: iconRequestTemplate,
    script: iconRequestScript,
  },
  {
    title: 'Icon button, no request',
    component: ActionButtonCopyDemo,
    code: copyTemplate,
    script: copyScript,
  },
];
