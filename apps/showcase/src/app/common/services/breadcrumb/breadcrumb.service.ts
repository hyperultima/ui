import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { findComponent } from '../../registry/registry';

/** One step of the trail: a link, or the current page when it has no `url`. */
export interface Crumb {
  label: string;
  url?: string;
}

/** Builds the top bar's breadcrumb trail from the current URL and the component registry. */
@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  private readonly _router = inject(Router);
  private readonly _url = toSignal(
    this._router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this._router.url },
  );

  /** The trail for the current page; the last crumb is the page itself. */
  readonly crumbs = computed<Crumb[]>(() => {
    const path = this._url().split(/[?#]/)[0];
    if (path.startsWith('/components/')) {
      const entry = findComponent(path.split('/')[2]);
      return [{ label: 'Components', url: '/' }, { label: entry?.name ?? 'Component' }];
    }
    if (path === '/getting-started')
      return [{ label: 'Components', url: '/' }, { label: 'Getting started' }];
    return [{ label: 'Components' }];
  });
}
