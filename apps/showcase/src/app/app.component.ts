import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideBlocks,
  lucideBookOpen,
  lucideExternalLink,
  lucideLayoutGrid,
  lucideMoon,
  lucideSun,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmSidebarImports } from '@hyperultima/ui/sidebar';
import { HlmToasterImports } from '@hyperultima/ui/sonner';
import { HlmTooltipImports } from '@hyperultima/ui/tooltip';
import { CATEGORIES, COMPONENTS, PACKAGE, SPARTAN_DOCS } from './common/registry/registry';
import { ThemeService } from './common/services/theme/theme.service';

/** Shell: sidebar with every component by category, top bar with links and theme toggle. */
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgIcon,
    HlmSidebarImports,
    HlmButtonImports,
    HlmTooltipImports,
    HlmToasterImports,
  ],
  providers: [
    provideIcons({
      lucideBlocks,
      lucideBookOpen,
      lucideExternalLink,
      lucideLayoutGrid,
      lucideMoon,
      lucideSun,
    }),
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly pkg = PACKAGE;
  protected readonly spartan = SPARTAN_DOCS;
  /** Sidebar groups, in category order. */
  protected readonly groups = CATEGORIES.map((category) => ({
    category,
    items: COMPONENTS.filter((c) => c.category === category),
  }));
}
