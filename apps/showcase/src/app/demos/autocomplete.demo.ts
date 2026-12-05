import { Component, computed, signal } from '@angular/core';
import { HlmAutocompleteImports } from '@hyperultima/ui/autocomplete';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-autocomplete [(search)]="search" [(value)]="value" class="w-64">
  <hlm-autocomplete-input placeholder="Search a city" />
  <hlm-autocomplete-content *hlmAutocompletePortal>
    <hlm-autocomplete-empty>No city found.</hlm-autocomplete-empty>
    <div hlmAutocompleteList>
      @for (city of filtered(); track city) {
        <hlm-autocomplete-item [value]="city">{{ city }}</hlm-autocomplete-item>
      }
    </div>
  </hlm-autocomplete-content>
</hlm-autocomplete>
`;

/** autocomplete: Default example. */
@Component({
  imports: [HlmAutocompleteImports],
  template: defaultTemplate,
})
class AutocompleteDefaultDemo {
  private readonly _cities = ['Amritsar', 'Bengaluru', 'Chandigarh', 'Delhi', 'Mumbai', 'Pune'];
  protected readonly search = signal('');
  protected readonly value = signal<string | null>(null);
  /** Cities containing the search text. */
  protected readonly filtered = computed(() =>
    this._cities.filter((c) => c.toLowerCase().includes(this.search().toLowerCase())),
  );
}

export const demos: Demo[] = [
  { title: 'Default', component: AutocompleteDefaultDemo, code: defaultTemplate },
];
