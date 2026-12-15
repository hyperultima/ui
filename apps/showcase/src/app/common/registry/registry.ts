import { Type } from '@angular/core';

/** One live example on a component page. */
export interface Demo {
  title: string;
  /** Standalone component that renders the example. */
  component: Type<unknown>;
  /** The example's template, shown under it (the same string the component renders). */
  code: string;
  /** Extra TypeScript the example needs (e.g. calling `toast()`), shown under the template. */
  script?: string;
}

export type Category =
  'Forms' | 'Overlays' | 'Layout & navigation' | 'Data & feedback' | 'Utilities';

/** A secondary entry point of @hyperultima/ui as listed in the showcase. */
export interface ComponentEntry {
  /** Entry point folder (`packages/ui/<slug>`), import path suffix and Spartan docs slug. */
  slug: string;
  name: string;
  category: Category;
  description: string;
  /** Exported names to import, e.g. `HlmButtonImports`. */
  imports: string[];
  /** Spartan brain (headless) entry point it builds on, if any. */
  brain?: string;
  /** Spartan docs page; false when Spartan has none. */
  docs: boolean;
  /** Lazily loads the live examples, so each page only ships its own demos. */
  demos?: () => Promise<Demo[]>;
}

export const PACKAGE = '@hyperultima/ui';
export const SPARTAN = 'https://www.spartan.ng';

/** Spartan documentation pages linked from the showcase. */
export const SPARTAN_DOCS = {
  installation: `${SPARTAN}/documentation/installation`,
  cli: `${SPARTAN}/documentation/cli`,
  theming: `${SPARTAN}/documentation/theming`,
  darkMode: `${SPARTAN}/documentation/dark-mode`,
  components: `${SPARTAN}/components`,
};

export const CATEGORIES: Category[] = [
  'Forms',
  'Overlays',
  'Layout & navigation',
  'Data & feedback',
  'Utilities',
];

/** Spartan docs URL of a component. */
export const docsUrl = (entry: ComponentEntry): string => `${SPARTAN}/components/${entry.slug}`;

/** `import { ... } from '@hyperultima/ui/<slug>';` for an entry. */
export const importLine = (entry: ComponentEntry): string =>
  `import { ${entry.imports.join(', ')} } from '${PACKAGE}/${entry.slug}';`;

/**
 * Every entry point of the package, in display order. `pnpm check` fails when
 * a folder in packages/ui is missing here (or the other way round), so add new
 * Spartan components to this list.
 */
export const COMPONENTS: ComponentEntry[] = [
  // Forms
  {
    slug: 'button',
    name: 'Button',
    category: 'Forms',
    description: 'Displays a button or a component that looks like a button.',
    imports: ['HlmButtonImports'],
    brain: 'button',
    docs: true,
    demos: () => import('../../demos/button.demo').then((m) => m.demos),
  },
  {
    slug: 'button-group',
    name: 'Button Group',
    category: 'Forms',
    description: 'Joins related buttons (and inputs or selects) into one control.',
    imports: ['HlmButtonGroupImports'],
    docs: true,
    demos: () => import('../../demos/button-group.demo').then((m) => m.demos),
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'Forms',
    description: 'A styled text field for forms.',
    imports: ['HlmInputImports'],
    brain: 'input',
    docs: true,
    demos: () => import('../../demos/input.demo').then((m) => m.demos),
  },
  {
    slug: 'input-group',
    name: 'Input Group',
    category: 'Forms',
    description: 'An input with icons, text or buttons attached inside the field.',
    imports: ['HlmInputGroupImports'],
    docs: true,
    demos: () => import('../../demos/input-group.demo').then((m) => m.demos),
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: 'Forms',
    description: 'A multi-line text field.',
    imports: ['HlmTextareaImports'],
    brain: 'textarea',
    docs: true,
    demos: () => import('../../demos/textarea.demo').then((m) => m.demos),
  },
  {
    slug: 'label',
    name: 'Label',
    category: 'Forms',
    description: 'An accessible label for a form control.',
    imports: ['HlmLabelImports'],
    brain: 'label',
    docs: true,
    demos: () => import('../../demos/label.demo').then((m) => m.demos),
  },
  {
    slug: 'field',
    name: 'Field',
    category: 'Forms',
    description: 'Lays out a label, control, description and error as one form field.',
    imports: ['HlmFieldImports'],
    brain: 'field',
    docs: true,
    demos: () => import('../../demos/field.demo').then((m) => m.demos),
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    description: 'A control that toggles between checked and not checked.',
    imports: ['HlmCheckboxImports'],
    brain: 'checkbox',
    docs: true,
    demos: () => import('../../demos/checkbox.demo').then((m) => m.demos),
  },
  {
    slug: 'radio-group',
    name: 'Radio Group',
    category: 'Forms',
    description: 'A set of options where only one can be selected.',
    imports: ['HlmRadioGroupImports'],
    brain: 'radio-group',
    docs: true,
    demos: () => import('../../demos/radio-group.demo').then((m) => m.demos),
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Forms',
    description: 'A control that switches a setting on or off.',
    imports: ['HlmSwitchImports'],
    brain: 'switch',
    docs: true,
    demos: () => import('../../demos/switch.demo').then((m) => m.demos),
  },
  {
    slug: 'slider',
    name: 'Slider',
    category: 'Forms',
    description: 'Selects a value (or range) by dragging along a track.',
    imports: ['HlmSliderImports'],
    brain: 'slider',
    docs: true,
    demos: () => import('../../demos/slider.demo').then((m) => m.demos),
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Forms',
    description: 'A list of options to pick from, opened by a trigger.',
    imports: ['HlmSelectImports'],
    brain: 'select',
    docs: true,
    demos: () => import('../../demos/select.demo').then((m) => m.demos),
  },
  {
    slug: 'autocomplete',
    name: 'Autocomplete',
    category: 'Forms',
    description: 'A text input that suggests matching options as you type.',
    imports: ['HlmAutocompleteImports'],
    brain: 'autocomplete',
    docs: true,
    demos: () => import('../../demos/autocomplete.demo').then((m) => m.demos),
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    category: 'Forms',
    description: 'A month view to pick a date, several dates or a range.',
    imports: ['HlmCalendarImports'],
    brain: 'calendar',
    docs: true,
    demos: () => import('../../demos/calendar.demo').then((m) => m.demos),
  },
  {
    slug: 'date-picker',
    name: 'Date Picker',
    category: 'Forms',
    description: 'A button that opens a calendar in a popover to pick a date.',
    imports: ['HlmDatePickerImports'],
    brain: 'date-picker',
    docs: true,
    demos: () => import('../../demos/date-picker.demo').then((m) => m.demos),
  },
  {
    slug: 'toggle',
    name: 'Toggle',
    category: 'Forms',
    description: 'A two-state button that is either on or off.',
    imports: ['HlmToggleImports'],
    brain: 'toggle',
    docs: true,
    demos: () => import('../../demos/toggle.demo').then((m) => m.demos),
  },
  {
    slug: 'toggle-group',
    name: 'Toggle Group',
    category: 'Forms',
    description: 'A set of toggles where one or several can be on.',
    imports: ['HlmToggleGroupImports'],
    brain: 'toggle-group',
    docs: true,
    demos: () => import('../../demos/toggle-group.demo').then((m) => m.demos),
  },

  // Overlays
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'Overlays',
    description: 'A window over the page that takes focus until it is closed.',
    imports: ['HlmDialogImports'],
    brain: 'dialog',
    docs: true,
    demos: () => import('../../demos/dialog.demo').then((m) => m.demos),
  },
  {
    slug: 'sheet',
    name: 'Sheet',
    category: 'Overlays',
    description: 'A panel that slides in from an edge of the screen.',
    imports: ['HlmSheetImports'],
    brain: 'sheet',
    docs: true,
    demos: () => import('../../demos/sheet.demo').then((m) => m.demos),
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: 'Overlays',
    description: 'Rich content in a floating panel, opened by a button.',
    imports: ['HlmPopoverImports'],
    brain: 'popover',
    docs: true,
    demos: () => import('../../demos/popover.demo').then((m) => m.demos),
  },
  {
    slug: 'account-menu',
    name: 'Account Menu',
    category: 'Overlays',
    description:
      'Avatar button with a popup: user, organizations, roles, an apps grid, links and sign out. Includes OIDC and launcher API helpers.',
    imports: ['HlmAccountMenuImports'],
    brain: 'popover',
    docs: false,
    demos: () => import('../../demos/account-menu.demo').then((m) => m.demos),
  },
  {
    slug: 'hover-card',
    name: 'Hover Card',
    category: 'Overlays',
    description: 'A preview card shown while hovering a link.',
    imports: ['HlmHoverCardImports'],
    brain: 'hover-card',
    docs: true,
    demos: () => import('../../demos/hover-card.demo').then((m) => m.demos),
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Overlays',
    description: 'A short hint shown on hover or keyboard focus.',
    imports: ['HlmTooltipImports'],
    brain: 'tooltip',
    docs: true,
    demos: () => import('../../demos/tooltip.demo').then((m) => m.demos),
  },
  {
    slug: 'dropdown-menu',
    name: 'Dropdown Menu',
    category: 'Overlays',
    description: 'A menu of actions or options opened by a button.',
    imports: ['HlmDropdownMenuImports'],
    docs: true,
    demos: () => import('../../demos/dropdown-menu.demo').then((m) => m.demos),
  },
  {
    slug: 'context-menu',
    name: 'Context Menu',
    category: 'Overlays',
    description: 'A menu opened by right-clicking an area. Uses the dropdown menu items.',
    imports: ['HlmContextMenuImports', 'HlmDropdownMenuImports'],
    docs: true,
    demos: () => import('../../demos/context-menu.demo').then((m) => m.demos),
  },
  {
    slug: 'sonner',
    name: 'Sonner (Toast)',
    category: 'Overlays',
    description:
      'Brief notifications with an icon per kind. Add <hlm-toaster /> once, then call toast.success(), toast.info(), toast.warning() or toast.error().',
    imports: ['HlmToasterImports'],
    brain: 'sonner',
    docs: true,
    demos: () => import('../../demos/sonner.demo').then((m) => m.demos),
  },
  {
    slug: 'command',
    name: 'Command',
    category: 'Overlays',
    description:
      'A searchable list of commands or pages, inline or as a palette dialog (Ctrl / ⌘ K).',
    imports: ['HlmCommandImports'],
    brain: 'command',
    docs: true,
    demos: () => import('../../demos/command.demo').then((m) => m.demos),
  },

  // Layout & navigation
  {
    slug: 'card',
    name: 'Card',
    category: 'Layout & navigation',
    description: 'A surface with a header, content and footer.',
    imports: ['HlmCardImports'],
    docs: true,
    demos: () => import('../../demos/card.demo').then((m) => m.demos),
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'Layout & navigation',
    description: 'Stacked headings that each expand to show a section.',
    imports: ['HlmAccordionImports'],
    brain: 'accordion',
    docs: true,
    demos: () => import('../../demos/accordion.demo').then((m) => m.demos),
  },
  {
    slug: 'collapsible',
    name: 'Collapsible',
    category: 'Layout & navigation',
    description: 'A section that expands and collapses.',
    imports: ['HlmCollapsibleImports'],
    brain: 'collapsible',
    docs: true,
    demos: () => import('../../demos/collapsible.demo').then((m) => m.demos),
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'Layout & navigation',
    description: 'Sections of content shown one at a time.',
    imports: ['HlmTabsImports'],
    brain: 'tabs',
    docs: true,
    demos: () => import('../../demos/tabs.demo').then((m) => m.demos),
  },
  {
    slug: 'separator',
    name: 'Separator',
    category: 'Layout & navigation',
    description: 'A horizontal or vertical dividing line.',
    imports: ['HlmSeparatorImports'],
    brain: 'separator',
    docs: true,
    demos: () => import('../../demos/separator.demo').then((m) => m.demos),
  },
  {
    slug: 'sidebar',
    name: 'Sidebar',
    category: 'Layout & navigation',
    description: 'An app navigation panel that collapses. This showcase is built with it.',
    imports: ['HlmSidebarImports'],
    docs: true,
    demos: () => import('../../demos/sidebar.demo').then((m) => m.demos),
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'Layout & navigation',
    description: 'Shows where the current page sits in the hierarchy.',
    imports: ['HlmBreadcrumbImports'],
    docs: true,
    demos: () => import('../../demos/breadcrumb.demo').then((m) => m.demos),
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    category: 'Layout & navigation',
    description: 'Page links for long lists, plus a numbered pager with page size.',
    imports: ['HlmPaginationImports'],
    docs: true,
    demos: () => import('../../demos/pagination.demo').then((m) => m.demos),
  },

  // Data & feedback
  {
    slug: 'table',
    name: 'Table',
    category: 'Data & feedback',
    description: 'Styled table elements for rows of data.',
    imports: ['HlmTableImports'],
    docs: true,
    demos: () => import('../../demos/table.demo').then((m) => m.demos),
  },
  {
    slug: 'data-table',
    name: 'Data Table',
    category: 'Data & feedback',
    description:
      'A table from column definitions: custom cells, skeleton rows while loading, an empty state, sortable headers, paging and clickable rows.',
    imports: ['HlmDataTableImports'],
    docs: false,
    demos: () => import('../../demos/data-table.demo').then((m) => m.demos),
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Data & feedback',
    description: 'A small label for a status or count.',
    imports: ['HlmBadgeImports'],
    docs: true,
    demos: () => import('../../demos/badge.demo').then((m) => m.demos),
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'Data & feedback',
    description: 'A user image with a fallback, alone or in a group.',
    imports: ['HlmAvatarImports'],
    brain: 'avatar',
    docs: true,
    demos: () => import('../../demos/avatar.demo').then((m) => m.demos),
  },
  {
    slug: 'progress',
    name: 'Progress',
    category: 'Data & feedback',
    description: 'Shows how far a task has got.',
    imports: ['HlmProgressImports'],
    brain: 'progress',
    docs: true,
    demos: () => import('../../demos/progress.demo').then((m) => m.demos),
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'Data & feedback',
    description: 'A placeholder shown while content loads.',
    imports: ['HlmSkeletonImports'],
    docs: true,
    demos: () => import('../../demos/skeleton.demo').then((m) => m.demos),
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: 'Data & feedback',
    description: 'An animated loading indicator.',
    imports: ['HlmSpinnerImports'],
    docs: true,
    demos: () => import('../../demos/spinner.demo').then((m) => m.demos),
  },
  {
    slug: 'empty',
    name: 'Empty',
    category: 'Data & feedback',
    description: 'An empty state: icon, message and a next step.',
    imports: ['HlmEmptyImports'],
    docs: true,
    demos: () => import('../../demos/empty.demo').then((m) => m.demos),
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    category: 'Data & feedback',
    description: 'Shows a keyboard key or shortcut.',
    imports: ['HlmKbdImports'],
    docs: true,
    demos: () => import('../../demos/kbd.demo').then((m) => m.demos),
  },

  // Utilities
  {
    slug: 'utils',
    name: 'Utils',
    category: 'Utilities',
    description:
      'hlm() merges Tailwind classes; provideSpartanHlm() sets the overlay defaults. Add it once in app.config.ts.',
    imports: ['hlm', 'provideSpartanHlm'],
    docs: false,
  },
  {
    slug: 'action-button',
    name: 'Action Button',
    category: 'Utilities',
    description:
      'Button for an action with a result: disabled with a circular progress icon while a request runs, then a drawn tick, then back to normal. confirm() shows the tick for actions without a request (copy). Icon on the left, also as an icon button.',
    imports: ['HlmActionButtonImports'],
    docs: false,
    demos: () => import('../../demos/action-button.demo').then((m) => m.demos),
  },
  {
    slug: 'sign-in',
    name: 'Sign In',
    category: 'Utilities',
    description:
      'Full-page sign-in screen for single sign-on: brand panel (logo, headline, features) on wide screens, one sign-in button with a loading state, links and a theme toggle.',
    imports: ['HlmSignInImports'],
    docs: false,
    demos: () => import('../../demos/sign-in.demo').then((m) => m.demos),
  },
  {
    slug: 'theme-toggle',
    name: 'Theme Toggle',
    category: 'Utilities',
    description:
      'System / light / dark menu button and HlmThemeService (saved choice, follows the OS). Configure with provideHlmTheme().',
    imports: ['HlmThemeToggleImports'],
    docs: false,
    demos: () => import('../../demos/theme-toggle.demo').then((m) => m.demos),
  },
];

/** The entry with this slug, if any. */
export const findComponent = (slug: string): ComponentEntry | undefined =>
  COMPONENTS.find((c) => c.slug === slug);
