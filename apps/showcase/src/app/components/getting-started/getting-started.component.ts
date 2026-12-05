import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideExternalLink } from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { PACKAGE, SPARTAN_DOCS } from '../../common/registry/registry';
import { CodeBlockComponent } from '../code-block/code-block.component';

/** One numbered step of the guide. */
interface Step {
  title: string;
  text: string;
  code: string;
}

/** How an app installs and uses the package, and how to move off local Spartan copies. */
@Component({
  selector: 'app-getting-started',
  imports: [NgIcon, HlmButtonImports, CodeBlockComponent],
  providers: [provideIcons({ lucideExternalLink })],
  templateUrl: './getting-started.component.html',
})
export class GettingStartedComponent {
  protected readonly pkg = PACKAGE;
  protected readonly spartan = SPARTAN_DOCS;

  protected readonly steps: Step[] = [
    {
      title: 'Install the package and its peers',
      text: 'Every Hyperultima frontend already has the peers; a new app adds them once.',
      code: `pnpm add ${PACKAGE} @spartan-ng/brain@1.9.0 @angular/cdk @ng-icons/core @ng-icons/lucide \\
  class-variance-authority clsx tailwind-merge
pnpm add -D tailwindcss @tailwindcss/postcss tw-animate-css`,
    },
    {
      title: 'Import the theme',
      text: 'In src/styles.css, after Tailwind. It also tells Tailwind to scan the package for its classes.',
      code: `@layer theme, base, components, utilities;
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/preflight.css' layer(base);
@import 'tailwindcss/utilities.css';
@import '${PACKAGE}/styles/theme.css';

/* App brand: override any token after the import */
:root {
  --primary: oklch(0.546 0.245 262.881);
}`,
    },
    {
      title: 'Add the providers',
      text: 'provideSpartanHlm() keeps dialogs, sheets and tooltips above fixed elements such as the toaster.',
      code: `// app.config.ts
import { provideSpartanHlm } from '${PACKAGE}/utils';

export const appConfig: ApplicationConfig = {
  providers: [provideSpartanHlm() /* , ... */],
};`,
    },
    {
      title: 'Use a component',
      text: 'Each component is its own entry point, so an app only bundles what it imports.',
      code: `import { HlmButtonImports } from '${PACKAGE}/button';

@Component({
  imports: [HlmButtonImports],
  template: \`<button hlmBtn variant="outline">Save</button>\`,
})
export class SaveComponent {}`,
    },
  ];

  /** Moving an existing app off the helm components the Spartan CLI generated into it. */
  protected readonly migration = `# In the app's frontend folder
# 1. Point imports at the package
grep -rl "@spartan-ng/helm/" src | xargs sed -i '' 's#@spartan-ng/helm/#${PACKAGE}/#g'
# 2. Remove the copies, their tsconfig.json "paths" and components.json
rm -rf src/libs/spartan components.json
# 3. styles.css: replace the Spartan preset and token blocks with
#    @import '${PACKAGE}/styles/theme.css';  (keep the app's own overrides)`;
}
