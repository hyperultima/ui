import { NgComponentOutlet } from '@angular/common';
import { Component, computed, effect, inject, input, resource } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideExternalLink } from '@ng-icons/lucide';
import { HlmBadgeImports } from '@hyperultima/ui/badge';
import { HlmBreadcrumbImports } from '@hyperultima/ui/breadcrumb';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmCardImports } from '@hyperultima/ui/card';
import { HlmSkeletonImports } from '@hyperultima/ui/skeleton';
import { HlmTabsImports } from '@hyperultima/ui/tabs';
import { PACKAGE, docsUrl, findComponent, importLine } from '../../common/registry/registry';
import { CodeBlockComponent } from '../code-block/code-block.component';

/** Snippet shown on the Utils page, which has no live demo. */
const UTILS_CODE = `// app.config.ts: once per app
import { provideSpartanHlm } from '${PACKAGE}/utils';

export const appConfig: ApplicationConfig = {
  providers: [provideSpartanHlm()],
};

// Merge Tailwind classes (later classes win over conflicting earlier ones)
import { hlm } from '${PACKAGE}/utils';

hlm('px-2 py-1', isActive && 'bg-primary', 'px-4'); // 'py-1 bg-primary px-4'`;

/** One component: import line, links, and each live example with its code. */
@Component({
  selector: 'app-component-detail',
  imports: [
    NgComponentOutlet,
    RouterLink,
    NgIcon,
    CodeBlockComponent,
    HlmBadgeImports,
    HlmBreadcrumbImports,
    HlmButtonImports,
    HlmCardImports,
    HlmSkeletonImports,
    HlmTabsImports,
  ],
  providers: [provideIcons({ lucideExternalLink })],
  templateUrl: './component-detail.component.html',
})
export class ComponentDetailComponent {
  /** Route param (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly entry = computed(() => findComponent(this.slug()));
  protected readonly importLine = computed(() => {
    const e = this.entry();
    return e ? importLine(e) : '';
  });
  protected readonly docsUrl = computed(() => {
    const e = this.entry();
    return e?.docs ? docsUrl(e) : null;
  });
  protected readonly utilsCode = UTILS_CODE;
  protected readonly pkg = PACKAGE;

  /** The entry's demos, loaded on demand. */
  protected readonly demos = resource({
    params: () => this.entry(),
    loader: ({ params }) => params.demos?.() ?? Promise.resolve([]),
  });

  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(`${this.entry()?.name ?? 'Not found'} · ${PACKAGE}`));
  }
}
