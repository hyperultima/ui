import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideExternalLink, lucideSearch } from '@ng-icons/lucide';
import { HlmBadgeImports } from '@hyperultima/ui/badge';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmCardImports } from '@hyperultima/ui/card';
import { HlmEmptyImports } from '@hyperultima/ui/empty';
import { HlmInputGroupImports } from '@hyperultima/ui/input-group';
import { HlmToggleGroupImports } from '@hyperultima/ui/toggle-group';
import type { ToggleValue } from '@spartan-ng/brain/toggle-group';
import { CATEGORIES, COMPONENTS, Category, PACKAGE, docsUrl } from '../../common/registry/registry';
import pkg from '../../../../../../packages/ui/package.json';

/** Dashboard: every component of the package, searchable and filterable by category. */
@Component({
  selector: 'app-overview',
  imports: [
    RouterLink,
    NgIcon,
    HlmBadgeImports,
    HlmButtonImports,
    HlmCardImports,
    HlmEmptyImports,
    HlmInputGroupImports,
    HlmToggleGroupImports,
  ],
  providers: [provideIcons({ lucideExternalLink, lucideSearch })],
  templateUrl: './overview.component.html',
})
export class OverviewComponent {
  protected readonly pkg = PACKAGE;
  /** Released version; the source manifest holds a placeholder (versions come from git tags). */
  protected readonly version = pkg.version.endsWith('-development') ? undefined : pkg.version;
  protected readonly brain = pkg.peerDependencies['@spartan-ng/brain'];
  protected readonly categories = CATEGORIES;
  protected readonly docsUrl = docsUrl;

  protected readonly query = signal('');
  /** Selected category; 'all' shows every one. */
  protected readonly category = signal<Category | 'all'>('all');

  protected readonly stats = [
    { label: 'Entry points', value: COMPONENTS.length },
    { label: 'With live demos', value: COMPONENTS.filter((c) => c.demos).length },
    { label: 'Categories', value: CATEGORIES.length },
  ];

  /** Components matching the search (name, slug or description) and the category. */
  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const cat = this.category();
    return COMPONENTS.filter(
      (c) =>
        (cat === 'all' || c.category === cat) &&
        (!q || `${c.name} ${c.slug} ${c.description}`.toLowerCase().includes(q)),
    );
  });

  /** Applies the category filter; a single, non-nullable toggle group emits one string. */
  protected pick(value: ToggleValue<Category | 'all'>): void {
    if (typeof value === 'string') this.category.set(value);
  }

  /** Count of components in a category, for the filter labels. */
  protected count(category: Category): number {
    return COMPONENTS.filter((c) => c.category === category).length;
  }
}
