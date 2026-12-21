import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { type DataTableColumn, HlmDataTableImports } from '@hyperultima/ui/data-table';
import { HlmDropdownMenuImports } from '@hyperultima/ui/dropdown-menu';

interface Row {
  id: number;
  name: string;
}

@Component({
  imports: [HlmDataTableImports, HlmDropdownMenuImports],
  template: `
    <hlm-data-table [data]="rows" [columns]="columns" [menuFor]="canAct">
      <ng-template hlmDataTableRowMenu let-row>
        <hlm-dropdown-menu>
          <button hlmDropdownMenuItem class="act-open">Open {{ row.name }}</button>
        </hlm-dropdown-menu>
      </ng-template>
    </hlm-data-table>
  `,
})
class Host {
  readonly rows: Row[] = [
    { id: 1, name: 'one' },
    { id: 2, name: 'two' },
  ];
  readonly columns: DataTableColumn<Row>[] = [{ key: 'name', header: 'Name' }];
  /** Row 2 has no actions */
  readonly canAct = (r: Row) => r.id === 1;
}

/** The row menu: one template, a "⋮" button and a context menu per row. */
describe('HlmDataTable row menu', () => {
  /** Renders the host table. */
  const setup = async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  };

  it('adds a "⋮" button to rows that have actions, and none to the others', async () => {
    const el = await setup();
    const rows = el.querySelectorAll('tbody tr');
    expect(rows[0].querySelector('button[aria-label="Row actions"]')).not.toBeNull();
    expect(rows[1].querySelector('button[aria-label="Row actions"]')).toBeNull();
    expect(el.querySelectorAll('thead th').length).toBe(2);
  });

  it('opens the same menu from the button and from a right click, with the row', async () => {
    const el = await setup();
    const row = el.querySelector('tbody tr') as HTMLElement;

    (row.querySelector('button[aria-label="Row actions"]') as HTMLElement).click();
    await Promise.resolve();
    expect(document.body.textContent).toContain('Open one');
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    document.querySelectorAll('.cdk-overlay-container *').forEach(() => undefined);

    row.dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 10, clientY: 10 }),
    );
    await Promise.resolve();
    expect(document.querySelectorAll('.act-open').length).toBeGreaterThan(0);
  });

  it('leaves the native context menu alone on rows without actions', async () => {
    const el = await setup();
    const row = el.querySelectorAll('tbody tr')[1] as HTMLElement;
    const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    row.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });
});
