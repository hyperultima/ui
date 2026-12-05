import { Component } from '@angular/core';
import { HlmBreadcrumbImports } from '@hyperultima/ui/breadcrumb';
import type { Demo } from '../common/registry/registry';

/** Template of the "Default" example, rendered and shown as code. */
const defaultTemplate = `
<nav hlmBreadcrumb>
  <ol hlmBreadcrumbList>
    <li hlmBreadcrumbItem><a hlmBreadcrumbLink link="/">Home</a></li>
    <li hlmBreadcrumbSeparator></li>
    <li hlmBreadcrumbItem><hlm-breadcrumb-ellipsis /></li>
    <li hlmBreadcrumbSeparator></li>
    <li hlmBreadcrumbItem><a hlmBreadcrumbLink link="/components/breadcrumb">Components</a></li>
    <li hlmBreadcrumbSeparator></li>
    <li hlmBreadcrumbItem><span hlmBreadcrumbPage>Breadcrumb</span></li>
  </ol>
</nav>
`;

/** breadcrumb: Default example. */
@Component({
  imports: [HlmBreadcrumbImports],
  template: defaultTemplate,
})
class BreadcrumbDefaultDemo {}

export const demos: Demo[] = [
  { title: 'Default', component: BreadcrumbDefaultDemo, code: defaultTemplate },
];
