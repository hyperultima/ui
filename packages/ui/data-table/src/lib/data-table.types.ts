/** Breakpoint below which a column is hidden (Tailwind's `sm` … `xl`). */
export type DataTableBreakpoint = 'sm' | 'md' | 'lg' | 'xl';

/** One column of an `hlm-data-table`. */
export interface DataTableColumn<T> {
  /** Unique key; also the row property shown when there is no `value` or cell template. */
  key: string;
  /** Header text. */
  header: string;
  /** Value of the cell (shown as text, and used for sorting). Defaults to `row[key]`. */
  value?: (row: T) => unknown;
  /** `end` right-aligns header and cells (numbers). */
  align?: 'start' | 'end';
  /** The header sorts by this column. */
  sortable?: boolean;
  /** Hidden below this breakpoint (low-value columns on phones). */
  hideBelow?: DataTableBreakpoint;
  /** Extra classes on the column's cells, e.g. `font-medium` or `max-w-40 truncate`. */
  class?: string;
}

/** Current sort of an `hlm-data-table`. */
export interface DataTableSort {
  key: string;
  direction: 'asc' | 'desc';
}
