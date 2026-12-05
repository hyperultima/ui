import { TestBed } from '@angular/core/testing';
import { App, appConfig } from './app';
import { ENTRY_POINTS } from './entry-points';

describe('@hyperultima/ui installed from its tarball', () => {
  it('exports something from every entry point', () => {
    for (const [name, exports] of Object.entries(ENTRY_POINTS)) {
      expect(Object.keys(exports).length, name).toBeGreaterThan(0);
    }
  });

  it('renders helm components with their classes', async () => {
    TestBed.configureTestingModule({ providers: appConfig.providers });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;

    const button = el.querySelector('button')!;
    expect(button.dataset['slot']).toBe('button');
    expect(button.className).toContain('inline-flex');
    expect(el.querySelector('hlm-spinner')!.getAttribute('role')).toBe('status');
    expect(el.querySelector('hlm-spinner ng-icon svg')).not.toBeNull();
  });
});
