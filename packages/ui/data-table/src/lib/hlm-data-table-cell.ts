import { Directive, inject, input, TemplateRef } from '@angular/core';

/**
 * Context of a cell template: the row, and the column's value for it. Typed
 * loosely because a template can't infer the table's row type.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface DataTableCellContext<T = any> {
  $implicit: T;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any;
}

/**
 * Custom cell for one column: `<ng-template hlmDataTableCell="status" let-row>…</ng-template>`
 * inside an `hlm-data-table`.
 */
@Directive({ selector: 'ng-template[hlmDataTableCell]' })
export class HlmDataTableCell {
  /** Key of the column this template renders. */
  readonly key = input.required<string>({ alias: 'hlmDataTableCell' });
  readonly template = inject<TemplateRef<DataTableCellContext>>(TemplateRef);

  /** Types the template's context for the compiler. */
  static ngTemplateContextGuard(_dir: HlmDataTableCell, ctx: unknown): ctx is DataTableCellContext {
    return true;
  }
}

/**
 * Replaces the default empty state of an `hlm-data-table`:
 * `<ng-template hlmDataTableEmpty>…an hlmEmpty with an action…</ng-template>`.
 */
@Directive({ selector: 'ng-template[hlmDataTableEmpty]' })
export class HlmDataTableEmpty {
  readonly template = inject(TemplateRef);
}

/**
 * Context of the row menu template: the row. Typed loosely because a template
 * can't infer the table's row type.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface DataTableRowMenuContext<T = any> {
  $implicit: T;
}

/**
 * The actions of a row, written once: `<ng-template hlmDataTableRowMenu let-row>
 * <hlm-dropdown-menu>…hlmDropdownMenuItem buttons…</hlm-dropdown-menu></ng-template>`.
 * The table shows the same menu behind a "⋮" button in a trailing column and
 * as the context menu of the row (right click), so every action is reachable
 * both ways. Use this instead of a hand-made actions column.
 */
@Directive({ selector: 'ng-template[hlmDataTableRowMenu]' })
export class HlmDataTableRowMenu {
  readonly template = inject<TemplateRef<DataTableRowMenuContext>>(TemplateRef);

  /** Types the template's context for the compiler. */
  static ngTemplateContextGuard(_dir: HlmDataTableRowMenu, ctx: unknown): ctx is DataTableRowMenuContext {
    return true;
  }
}
