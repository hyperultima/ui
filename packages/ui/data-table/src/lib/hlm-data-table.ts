import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  input,
  model,
  numberAttribute,
  output,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowDown,
  lucideArrowUp,
  lucideChevronLeft,
  lucideChevronRight,
  lucideChevronsUpDown,
  lucideEllipsis,
  lucideInbox,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmButtonGroupImports } from '@hyperultima/ui/button-group';
import { HlmContextMenuTrigger } from '@hyperultima/ui/context-menu';
import { HlmDropdownMenuTrigger } from '@hyperultima/ui/dropdown-menu';
import { HlmEmptyImports } from '@hyperultima/ui/empty';
import { HlmSkeletonImports } from '@hyperultima/ui/skeleton';
import { HlmTableImports } from '@hyperultima/ui/table';
import type { DataTableBreakpoint, DataTableColumn, DataTableSort } from './data-table.types';
import { HlmDataTableCell, HlmDataTableEmpty, HlmDataTableRowMenu } from './hlm-data-table-cell';

/** Classes that hide a column below a breakpoint (literal, so Tailwind generates them). */
const HIDE_BELOW: Record<DataTableBreakpoint, string> = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
  xl: 'hidden xl:table-cell',
};

/** Sorts nulls last, numbers and dates by value, text naturally ("item 2" before "item 10"). */
const compare = (a: unknown, b: unknown): number => {
  if (a == null || a === '') return b == null || b === '' ? 0 : 1;
  if (b == null || b === '') return -1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
};

/**
 * A table of rows built on the helm table: columns from `columns`, custom
 * cells from `hlmDataTableCell` templates, skeleton rows while `data` is null,
 * an empty state when it is empty, sortable headers, optional paging (client
 * side, or server side with `total`) and clickable or linked rows. Scrolls
 * sideways on narrow screens; columns can hide below a breakpoint. Row actions
 * (`hlmDataTableRowMenu`) appear behind a "⋮" button and, the same, as the
 * context menu of the row.
 */
@Component({
  selector: 'hlm-data-table',
  imports: [
    NgTemplateOutlet,
    RouterLink,
    NgIcon,
    HlmButtonImports,
    HlmButtonGroupImports,
    HlmContextMenuTrigger,
    HlmDropdownMenuTrigger,
    HlmEmptyImports,
    HlmSkeletonImports,
    HlmTableImports,
  ],
  providers: [
    provideIcons({
      lucideArrowDown,
      lucideArrowUp,
      lucideChevronLeft,
      lucideChevronRight,
      lucideChevronsUpDown,
      lucideEllipsis,
      lucideInbox,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', 'data-slot': 'data-table' },
  template: `
    <div class="bg-card overflow-hidden rounded-xl border">
      @if (!loading() && !total()) {
        @if (emptyTpl(); as tpl) {
          <ng-container *ngTemplateOutlet="tpl.template" />
        } @else {
          <div hlmEmpty>
            <div hlmEmptyHeader>
              <div hlmEmptyMedia variant="icon"><ng-icon name="lucideInbox" /></div>
              <div hlmEmptyTitle>{{ emptyTitle() }}</div>
              @if (emptyDescription()) {
                <p hlmEmptyDescription>{{ emptyDescription() }}</p>
              }
            </div>
          </div>
        }
      } @else {
        <div hlmTableContainer>
          <table hlmTable>
            <thead hlmTHead>
              <tr hlmTr>
                @for (col of columns(); track col.key) {
                  <th
                    hlmTh
                    [class]="cellClass(col)"
                    [attr.aria-sort]="ariaSort(col)"
                  >
                    @if (col.sortable) {
                      <button
                        type="button"
                        class="hover:text-foreground -mx-1 inline-flex items-center gap-1 rounded-md px-1 py-0.5"
                        (click)="toggleSort(col)"
                      >
                        {{ col.header }}
                        <ng-icon
                          size="14"
                          class="opacity-60"
                          [name]="
                            sort()?.key !== col.key
                              ? 'lucideChevronsUpDown'
                              : sort()!.direction === 'asc'
                                ? 'lucideArrowUp'
                                : 'lucideArrowDown'
                          "
                        />
                      </button>
                    } @else {
                      {{ col.header }}
                    }
                  </th>
                }
                @if (rowMenu()) {
                  <th hlmTh class="w-12"><span class="sr-only">{{ menuLabel() }}</span></th>
                }
              </tr>
            </thead>
            <tbody hlmTBody>
              @if (loading()) {
                @for (i of skeletons(); track i) {
                  <tr hlmTr>
                    @for (col of columns(); track col.key) {
                      <td hlmTd [class]="cellClass(col)">
                        <hlm-skeleton class="inline-block h-4 w-full max-w-28" />
                      </td>
                    }
                    @if (rowMenu()) {
                      <td hlmTd class="w-12"></td>
                    }
                  </tr>
                }
              } @else {
                @for (row of pageRows(); track rowId()(row)) {
                  <tr
                    hlmTr
                    [class.cursor-pointer]="clickable()"
                    [class.hover:bg-muted/50]="clickable()"
                    [attr.tabindex]="clickable() ? 0 : null"
                    [routerLink]="rowLink() ? rowLink()!(row) : null"
                    [hlmContextMenuTrigger]="rowMenu()?.template ?? null"
                    [hlmContextMenuTriggerData]="{ $implicit: row }"
                    [disabled]="!rowMenu() || !menuFor()(row)"
                    (click)="rowClick.emit(row)"
                    (keydown.enter)="rowClick.emit(row)"
                  >
                    @for (col of columns(); track col.key) {
                      <td hlmTd [class]="cellClass(col)">
                        @if (cellTemplates()[col.key]; as tpl) {
                          <ng-container
                            *ngTemplateOutlet="tpl; context: { $implicit: row, value: valueOf(col, row) }"
                          />
                        } @else {
                          {{ valueOf(col, row) ?? '' }}
                        }
                      </td>
                    }
                    @if (rowMenu(); as menu) {
                      <td hlmTd class="w-12 text-right">
                        @if (menuFor()(row)) {
                          <button
                            type="button"
                            hlmBtn
                            size="icon-sm"
                            variant="ghost"
                            [attr.aria-label]="menuLabel()"
                            [hlmDropdownMenuTrigger]="menu.template"
                            [hlmDropdownMenuTriggerData]="{ $implicit: row }"
                            align="end"
                            (click)="$event.stopPropagation()"
                            (keydown.enter)="$event.stopPropagation()"
                          >
                            <ng-icon name="lucideEllipsis" />
                          </button>
                        }
                      </td>
                    }
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
      }
    </div>

    @if (pageSize() && !loading() && total()) {
      <div class="mt-3 flex items-center justify-between gap-2 text-sm">
        <span class="text-muted-foreground">{{ countLabel()(total()) }}</span>
        @if (pages() > 1) {
          <div hlmButtonGroup aria-label="Pages">
            <button
              hlmBtn
              size="icon"
              variant="outline"
              aria-label="Previous page"
              [disabled]="currentPage() <= 1"
              (click)="page.set(currentPage() - 1)"
            >
              <ng-icon name="lucideChevronLeft" />
            </button>
            <span hlmButtonGroupText class="tabular-nums">{{ currentPage() }} / {{ pages() }}</span>
            <button
              hlmBtn
              size="icon"
              variant="outline"
              aria-label="Next page"
              [disabled]="currentPage() >= pages()"
              (click)="page.set(currentPage() + 1)"
            >
              <ng-icon name="lucideChevronRight" />
            </button>
          </div>
        }
      </div>
    }
  `,
})
export class HlmDataTable<T> {
  /** Rows; `null` / `undefined` while loading (skeleton rows). With `total`, the current page only. */
  readonly data = input<readonly T[] | null | undefined>(undefined);
  readonly columns = input.required<readonly DataTableColumn<T>[]>();
  /** Identity of a row for change tracking. */
  readonly rowId = input<(row: T) => unknown>((row) => (row as { id?: unknown })?.id ?? row);
  /** Makes rows links (`routerLink` commands or URL). */
  readonly rowLink = input<((row: T) => string | readonly unknown[]) | null>(null);
  /** Hover style and keyboard focus on rows (set when you handle `rowClick`). */
  readonly clickableRows = input(false, { transform: booleanAttribute });
  /** Skeleton rows shown while loading. */
  readonly skeletonRows = input(5, { transform: numberAttribute });
  /** Default empty state (an `hlmDataTableEmpty` template replaces it). */
  readonly emptyTitle = input('No results');
  readonly emptyDescription = input('');

  /** Sort shown in the headers; two-way bindable. */
  readonly sort = model<DataTableSort | null>(null);
  /** Only report sort changes (the server sorts); otherwise rows are sorted here. */
  readonly manualSort = input(false, { transform: booleanAttribute });

  /** Rows per page; unset = no paging. */
  readonly pageSize = input<number | null>(null);
  /** Current page, from 1; two-way bindable. */
  readonly page = model(1);
  /** Server side paging: the number of rows on all pages (`data` is the current page). */
  readonly totalRows = input<number | null>(null);
  /** Text of the row count under the table. */
  readonly countLabel = input<(count: number) => string>((n) => `${n} ${n === 1 ? 'result' : 'results'}`);

  /** Accessible name of the "⋮" button of the row menu (an `hlmDataTableRowMenu` template). */
  readonly menuLabel = input('Row actions');
  /** Rows that have no actions return false: no "⋮" button and no context menu for them. */
  readonly menuFor = input<(row: T) => boolean>(() => true);

  /** A row was clicked or Enter was pressed on it. */
  readonly rowClick = output<T>();

  private readonly _cells = contentChildren(HlmDataTableCell);
  protected readonly emptyTpl = contentChild(HlmDataTableEmpty);
  /** The row actions, shown behind a "⋮" button and as the row's context menu. */
  protected readonly rowMenu = contentChild(HlmDataTableRowMenu);

  protected readonly loading = computed(() => this.data() == null);
  protected readonly clickable = computed(() => this.clickableRows() || !!this.rowLink());
  protected readonly skeletons = computed(() => Array.from({ length: this.skeletonRows() }, (_, i) => i));
  /** Cell templates by column key. */
  protected readonly cellTemplates = computed(() =>
    Object.fromEntries(this._cells().map((c) => [c.key(), c.template])),
  );

  /** Rows after the local sort (unless `manualSort`). */
  private readonly _sorted = computed(() => {
    const rows = this.data() ?? [];
    const s = this.sort();
    const col = s && this.columns().find((c) => c.key === s.key);
    if (!s || !col || this.manualSort()) return rows;
    const dir = s.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => dir * compare(this.valueOf(col, a), this.valueOf(col, b)));
  });

  /** Rows on all pages. */
  protected readonly total = computed(() => this.totalRows() ?? this._sorted().length);
  protected readonly pages = computed(() =>
    this.pageSize() ? Math.max(1, Math.ceil(this.total() / this.pageSize()!)) : 1,
  );
  protected readonly currentPage = computed(() => Math.min(Math.max(1, this.page()), this.pages()));
  /** The rows to show: the page's slice for client side paging, else all. */
  protected readonly pageRows = computed(() => {
    const size = this.pageSize();
    if (!size || this.totalRows() != null) return this._sorted();
    const start = (this.currentPage() - 1) * size;
    return this._sorted().slice(start, start + size);
  });

  /** The column's value for a row: `value(row)`, else `row[key]`. */
  protected valueOf(col: DataTableColumn<T>, row: T): unknown {
    return col.value ? col.value(row) : (row as Record<string, unknown>)[col.key];
  }

  /** Classes of a column's header and cells: alignment, breakpoint, extra. */
  protected cellClass(col: DataTableColumn<T>): string {
    return [col.align === 'end' ? 'text-right' : '', col.hideBelow ? HIDE_BELOW[col.hideBelow] : '', col.class ?? '']
      .filter(Boolean)
      .join(' ');
  }

  /** Header `aria-sort` of a sortable column. */
  protected ariaSort(col: DataTableColumn<T>): string | null {
    if (!col.sortable) return null;
    const s = this.sort();
    return s?.key !== col.key ? 'none' : s.direction === 'asc' ? 'ascending' : 'descending';
  }

  /** Header click: ascending, then descending, then unsorted; back to page 1. */
  protected toggleSort(col: DataTableColumn<T>) {
    const s = this.sort();
    this.sort.set(
      s?.key !== col.key
        ? { key: col.key, direction: 'asc' }
        : s.direction === 'asc'
          ? { key: col.key, direction: 'desc' }
          : null,
    );
    this.page.set(1);
  }
}
