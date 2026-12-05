import { Component } from '@angular/core';
import { HlmFieldImports } from '@hyperultima/ui/field';
import { HlmInputImports } from '@hyperultima/ui/input';
import { HlmButtonImports } from '@hyperultima/ui/button';
import type { Demo } from '../common/registry/registry';

/** Template of the "Form fields" example, rendered and shown as code. */
const formFieldsTemplate = `
<form class="w-full max-w-md">
  <fieldset hlmFieldSet>
    <legend hlmFieldLegend>Profile</legend>
    <hlm-field-description>Shown to other staff of your tenant.</hlm-field-description>
    <hlm-field-group>
      <hlm-field>
        <label hlmFieldLabel for="name">Full name</label>
        <input hlmInput id="name" placeholder="Asha Rao" />
      </hlm-field>
      <hlm-field>
        <label hlmFieldLabel for="phone">Phone</label>
        <input hlmInput id="phone" type="tel" />
        <hlm-field-description>Used for login codes only.</hlm-field-description>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <button hlmBtn type="button">Save</button>
        <button hlmBtn type="button" variant="outline">Cancel</button>
      </hlm-field>
    </hlm-field-group>
  </fieldset>
</form>
`;

/** field: Form fields example. */
@Component({
  imports: [HlmFieldImports, HlmInputImports, HlmButtonImports],
  template: formFieldsTemplate,
})
class FieldFormFieldsDemo {}

export const demos: Demo[] = [
  { title: 'Form fields', component: FieldFormFieldsDemo, code: formFieldsTemplate },
];
