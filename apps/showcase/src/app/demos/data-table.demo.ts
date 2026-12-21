import { Component, signal } from '@angular/core';
import { HlmBadgeImports } from '@hyperultima/ui/badge';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { type DataTableColumn, HlmDataTableImports } from '@hyperultima/ui/data-table';
import { HlmDropdownMenuImports } from '@hyperultima/ui/dropdown-menu';
import { HlmEmptyImports } from '@hyperultima/ui/empty';
import { toast } from '@spartan-ng/brain/sonner';
import type { Demo } from '../common/registry/registry';

/** A sample row. */
interface Invoice {
  id: string;
  customer: string;
  status: 'paid' | 'due';
  amount: number;
}

const INVOICES: Invoice[] = Array.from({ length: 23 }, (_, i) => ({
  id: `INV-${String(i + 1).padStart(3, '0')}`,
  customer: ['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli'][i % 5],
  status: i % 3 === 0 ? 'due' : 'paid',
  amount: 40 + ((i * 37) % 260),
}));

/** Column definitions shared by the examples. */
const COLUMNS: DataTableColumn<Invoice>[] = [
  { key: 'id', header: 'Invoice', sortable: true, class: 'font-medium' },
  { key: 'customer', header: 'Customer', sortable: true, hideBelow: 'sm' },
  { key: 'status', header: 'Status' },
  {
    key: 'amount',
    header: 'Amount',
    sortable: true,
    align: 'end',
    class: 'tabular-nums',
    value: (r) => r.amount,
  },
];

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<hlm-data-table
  [data]="rows"
  [columns]="columns"
  [pageSize]="8"
  clickableRows
  (rowClick)="open($event)"
>
  <ng-template hlmDataTableCell="status" let-row>
    <span hlmBadge [variant]="row.status === 'paid' ? 'secondary' : 'destructive'">
      {{ row.status === 'paid' ? 'Paid' : 'Due' }}
    </span>
  </ng-template>
  <ng-template hlmDataTableCell="amount" let-value="value">\${{ value }}</ng-template>
</hlm-data-table>
`;

/** TypeScript of the "Default" example: the columns. */
const defaultScript = `
columns: DataTableColumn<Invoice>[] = [
  { key: 'id', header: 'Invoice', sortable: true, class: 'font-medium' },
  { key: 'customer', header: 'Customer', sortable: true, hideBelow: 'sm' },
  { key: 'status', header: 'Status' },
  { key: 'amount', header: 'Amount', sortable: true, align: 'end', class: 'tabular-nums' },
];
`;

/** data-table: sortable headers, a custom cell, client side paging, clickable rows. */
@Component({
  imports: [HlmDataTableImports, HlmBadgeImports],
  template: defaultTemplate,
})
class DataTableDefaultDemo {
  protected readonly rows = INVOICES;
  protected readonly columns = COLUMNS;

  /** Demo row click. */
  protected open(row: Invoice) {
    toast(`Open ${row.id}`);
  }
}

/** Template of the "Loading and empty" example. */
const statesTemplate = `
<div class="grid gap-4">
  <button hlmBtn variant="outline" class="justify-self-start" (click)="toggle()">
    {{ rows() === null ? 'Show empty' : 'Show loading' }}
  </button>
  <!-- null = loading (skeleton rows); [] = the empty state -->
  <hlm-data-table [data]="rows()" [columns]="columns" [skeletonRows]="3">
    <ng-template hlmDataTableEmpty>
      <div hlmEmpty>
        <div hlmEmptyHeader>
          <div hlmEmptyTitle>No invoices yet</div>
          <p hlmEmptyDescription>Invoices show up here once a customer is billed.</p>
        </div>
        <div hlmEmptyContent><button hlmBtn>Create invoice</button></div>
      </div>
    </ng-template>
  </hlm-data-table>
</div>
`;

/** data-table: skeleton rows while loading, a custom empty state. */
@Component({
  imports: [HlmDataTableImports, HlmButtonImports, HlmEmptyImports],
  template: statesTemplate,
})
class DataTableStatesDemo {
  protected readonly rows = signal<Invoice[] | null>(null);
  protected readonly columns = COLUMNS;

  /** Switches between loading and empty. */
  protected toggle() {
    this.rows.update((r) => (r === null ? [] : null));
  }
}

/** Template of the "Row menu" example. */
const menuTemplate = `
<!-- One menu, two ways in: the "⋮" button of each row and a right click on it -->
<hlm-data-table [data]="rows" [columns]="columns" [menuFor]="canEdit">
  <ng-template hlmDataTableRowMenu let-row>
    <hlm-dropdown-menu class="w-44">
      <hlm-dropdown-menu-group>
        <button hlmDropdownMenuItem (click)="open(row)">Open</button>
        <button hlmDropdownMenuItem (click)="remind(row)">Send reminder</button>
      </hlm-dropdown-menu-group>
      <hlm-dropdown-menu-separator />
      <button hlmDropdownMenuItem variant="destructive" (click)="remove(row)">Delete</button>
    </hlm-dropdown-menu>
  </ng-template>
</hlm-data-table>
`;

/** data-table: the actions of a row behind "⋮" and in the row's context menu. */
@Component({
  imports: [HlmDataTableImports, HlmDropdownMenuImports],
  template: menuTemplate,
})
class DataTableMenuDemo {
  protected readonly rows = INVOICES.slice(0, 6);
  protected readonly columns = COLUMNS;
  /** Paid invoices have no actions here: no "⋮" and no context menu on them. */
  protected readonly canEdit = (row: Invoice) => row.status === 'due';

  /** Demo actions. */
  protected open(row: Invoice) {
    toast(`Open ${row.id}`);
  }
  protected remind(row: Invoice) {
    toast(`Reminder sent for ${row.id}`);
  }
  protected remove(row: Invoice) {
    toast(`Delete ${row.id}`);
  }
}

export const demos: Demo[] = [
  {
    title: 'Sorting, paging, custom cells',
    component: DataTableDefaultDemo,
    code: defaultTemplate,
    script: defaultScript,
  },
  { title: 'Loading and empty', component: DataTableStatesDemo, code: statesTemplate },
  { title: 'Row menu and context menu', component: DataTableMenuDemo, code: menuTemplate },
];
