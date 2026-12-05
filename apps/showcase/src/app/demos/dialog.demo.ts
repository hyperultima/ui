import { Component, signal } from '@angular/core';
import { HlmDialogImports } from '@hyperultima/ui/dialog';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmFieldImports } from '@hyperultima/ui/field';
import { HlmInputImports } from '@hyperultima/ui/input';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-dialog>
  <button hlmDialogTrigger hlmBtn variant="outline">Edit profile</button>
  <hlm-dialog-content *hlmDialogPortal="let ctx" class="sm:max-w-md">
    <hlm-dialog-header>
      <h3 hlmDialogTitle>Edit profile</h3>
      <p hlmDialogDescription>Make changes to your profile, then save.</p>
    </hlm-dialog-header>
    <hlm-field>
      <label hlmFieldLabel for="dialog-name">Name</label>
      <input hlmInput id="dialog-name" value="Asha Rao" />
    </hlm-field>
    <hlm-dialog-footer>
      <button hlmBtn variant="outline" hlmDialogClose>Cancel</button>
      <button hlmBtn (click)="ctx.close()">Save</button>
    </hlm-dialog-footer>
  </hlm-dialog-content>
</hlm-dialog>
`;

/** dialog: Default example. */
@Component({
  imports: [HlmDialogImports, HlmButtonImports, HlmFieldImports, HlmInputImports],
  template: defaultTemplate,
})
class DialogDefaultDemo {}

/** Template of the "Controlled by state" example, rendered and shown as code. */
const controlledByStateTemplate = `
<button hlmBtn (click)="open.set(true)">Open from code</button>
<hlm-dialog [state]="open() ? 'open' : 'closed'" (closed)="open.set(false)">
  <hlm-dialog-content *hlmDialogPortal class="sm:max-w-sm">
    <hlm-dialog-header>
      <h3 hlmDialogTitle>Opened by a signal</h3>
      <p hlmDialogDescription>Bind [state] when code decides when the dialog shows.</p>
    </hlm-dialog-header>
  </hlm-dialog-content>
</hlm-dialog>
`;

/** dialog: Controlled by state example. */
@Component({
  imports: [HlmDialogImports, HlmButtonImports, HlmFieldImports, HlmInputImports],
  template: controlledByStateTemplate,
})
class DialogControlledByStateDemo {
  protected readonly open = signal(false);
}

export const demos: Demo[] = [
  { title: 'Default', component: DialogDefaultDemo, code: defaultTemplate },
  {
    title: 'Controlled by state',
    component: DialogControlledByStateDemo,
    code: controlledByStateTemplate,
  },
];
