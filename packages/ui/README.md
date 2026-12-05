# @hyperultima/ui

Hyperultima's shared Angular UI kit: [Spartan UI](https://www.spartan.ng) helm components and the base theme. Each component is a secondary entry point, so an app only bundles what it imports. Browse them with live examples at https://hyperultima.github.io/ui/.

## Install

```sh
pnpm add @hyperultima/ui @spartan-ng/brain@1.9.0 @angular/cdk @ng-icons/core @ng-icons/lucide \
  class-variance-authority clsx tailwind-merge
pnpm add -D tailwindcss @tailwindcss/postcss tw-animate-css
```

## Set up

```css
/* src/styles.css */
@layer theme, base, components, utilities;
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/preflight.css' layer(base);
@import 'tailwindcss/utilities.css';
@import '@hyperultima/ui/styles/theme.css';

/* App brand: override tokens after the import */
:root {
  --primary: oklch(0.546 0.245 262.881);
}
```

The theme also points Tailwind at this package (`@source`), so the components' classes are generated in your app. Dark mode: toggle the `dark` class on `<html>`.

```ts
// app.config.ts
import { provideSpartanHlm } from '@hyperultima/ui/utils';

export const appConfig: ApplicationConfig = {
  providers: [provideSpartanHlm()],
};
```

## Use

```ts
import { HlmButtonImports } from '@hyperultima/ui/button';

@Component({
  imports: [HlmButtonImports],
  template: `<button hlmBtn variant="outline">Save</button>`,
})
export class SaveComponent {}
```

Entry points: accordion, autocomplete, avatar, badge, breadcrumb, button, calendar, card, checkbox, collapsible, context-menu, date-picker, dialog, dropdown-menu, empty, field, hover-card, input, input-group, label, pagination, popover, progress, radio-group, select, separator, sheet, sidebar, skeleton, slider, sonner, spinner, switch, table, tabs, textarea, toggle, toggle-group, tooltip, utils.

The APIs are Spartan's: see `https://www.spartan.ng/components/<name>`.
