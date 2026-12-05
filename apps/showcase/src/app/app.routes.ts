import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Components · @hyperultima/ui',
    loadComponent: () =>
      import('./components/overview/overview.component').then((m) => m.OverviewComponent),
  },
  {
    path: 'getting-started',
    title: 'Getting started · @hyperultima/ui',
    loadComponent: () =>
      import('./components/getting-started/getting-started.component').then(
        (m) => m.GettingStartedComponent,
      ),
  },
  {
    path: 'components/:slug',
    loadComponent: () =>
      import('./components/component-detail/component-detail.component').then(
        (m) => m.ComponentDetailComponent,
      ),
  },
  { path: '**', redirectTo: '' },
];
