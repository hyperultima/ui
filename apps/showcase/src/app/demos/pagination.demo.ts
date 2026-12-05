import { Component, signal } from '@angular/core';
import { HlmPaginationImports } from '@hyperultima/ui/pagination';
import type { Demo } from '../common/registry/registry';

/** Template of the "Numbered with page size" example, rendered and shown as code. */
const numberedWithPageSizeTemplate = `
<hlm-numbered-pagination
  class="w-full"
  [(currentPage)]="page"
  [(itemsPerPage)]="pageSize"
  [totalItems]="240"
/>
`;

/** pagination: Numbered with page size example. */
@Component({
  imports: [HlmPaginationImports],
  template: numberedWithPageSizeTemplate,
})
class PaginationNumberedWithPageSizeDemo {
  protected readonly page = signal(1);
  protected readonly pageSize = signal(10);
}

/** Template of the "Links" example, rendered and shown as code. */
const linksTemplate = `
<nav hlmPagination>
  <ul hlmPaginationContent>
    <li hlmPaginationItem><hlm-pagination-previous link="." /></li>
    <li hlmPaginationItem><a hlmPaginationLink link=".">1</a></li>
    <li hlmPaginationItem><a hlmPaginationLink link="." isActive>2</a></li>
    <li hlmPaginationItem><a hlmPaginationLink link=".">3</a></li>
    <li hlmPaginationItem><hlm-pagination-ellipsis /></li>
    <li hlmPaginationItem><hlm-pagination-next link="." /></li>
  </ul>
</nav>
`;

/** pagination: Links example. */
@Component({
  imports: [HlmPaginationImports],
  template: linksTemplate,
})
class PaginationLinksDemo {}

export const demos: Demo[] = [
  {
    title: 'Numbered with page size',
    component: PaginationNumberedWithPageSizeDemo,
    code: numberedWithPageSizeTemplate,
  },
  { title: 'Links', component: PaginationLinksDemo, code: linksTemplate },
];
