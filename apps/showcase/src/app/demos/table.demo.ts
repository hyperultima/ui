import { Component } from '@angular/core';
import { HlmTableImports } from '@hyperultima/ui/table';
import { HlmBadgeImports } from '@hyperultima/ui/badge';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<div hlmTableContainer class="w-full">
  <table hlmTable>
    <caption hlmTableCaption>Recent invoices.</caption>
    <thead hlmTableHeader>
      <tr hlmTableRow>
        <th hlmTableHead>Invoice</th>
        <th hlmTableHead>Status</th>
        <th hlmTableHead class="text-right">Amount</th>
      </tr>
    </thead>
    <tbody hlmTableBody>
      @for (row of rows; track row.id) {
        <tr hlmTableRow>
          <td hlmTableCell class="font-medium">{{ row.id }}</td>
          <td hlmTableCell>
            <span hlmBadge [variant]="row.paid ? 'secondary' : 'destructive'">
              {{ row.paid ? 'Paid' : 'Due' }}
            </span>
          </td>
          <td hlmTableCell class="text-right">{{ row.amount }}</td>
        </tr>
      }
    </tbody>
  </table>
</div>
`;

/** table: Default example. */
@Component({
  imports: [HlmTableImports, HlmBadgeImports],
  template: defaultTemplate,
})
class TableDefaultDemo {
  protected readonly rows = [
    { id: 'INV-001', paid: true, amount: '₹2,500.00' },
    { id: 'INV-002', paid: false, amount: '₹1,200.00' },
    { id: 'INV-003', paid: true, amount: '₹9,999.00' },
  ];
}

export const demos: Demo[] = [
  { title: 'Default', component: TableDefaultDemo, code: defaultTemplate },
];
