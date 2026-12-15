import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HlmActionButton, HlmActionButtonImports } from '@hyperultima/ui/action-button';

@Component({
  imports: [HlmActionButtonImports],
  template: `<button hlmActionBtn [loading]="loading()" [failed]="failed()">Save</button>`,
})
class Host {
  readonly loading = signal(false);
  readonly failed = signal(false);
}

/** The state machine: idle → loading (disabled) → success (tick) → idle. */
describe('HlmActionButton', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  /** Renders the host and returns its fixture and the button element. */
  const setup = () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    return { fixture, button };
  };

  it('disables itself while loading, shows the tick, then reverts', () => {
    const { fixture, button } = setup();
    expect(button.disabled).toBe(false);

    button.click();
    fixture.componentInstance.loading.set(true);
    fixture.detectChanges();
    expect(button.dataset['state']).toBe('loading');
    expect(button.disabled).toBe(true);

    fixture.componentInstance.loading.set(false);
    fixture.detectChanges();
    expect(button.dataset['state']).toBe('success');

    vi.advanceTimersByTime(1500);
    fixture.detectChanges();
    expect(button.dataset['state']).toBe('idle');
    expect(button.disabled).toBe(false);
  });

  it('skips the tick when the request failed', () => {
    const { fixture, button } = setup();
    button.click();
    fixture.componentInstance.loading.set(true);
    fixture.detectChanges();
    fixture.componentInstance.failed.set(true);
    fixture.componentInstance.loading.set(false);
    fixture.detectChanges();
    expect(button.dataset['state']).toBe('idle');
  });

  it('skips the tick when the request was not started by a click', () => {
    const { fixture, button } = setup();
    fixture.componentInstance.loading.set(true);
    fixture.detectChanges();
    expect(button.dataset['state']).toBe('loading');
    fixture.componentInstance.loading.set(false);
    fixture.detectChanges();
    expect(button.dataset['state']).toBe('idle');
  });

  it('a click counts for the next request only', () => {
    const { fixture, button } = setup();
    button.click();
    for (let i = 0; i < 2; i++) {
      fixture.componentInstance.loading.set(true);
      fixture.detectChanges();
      fixture.componentInstance.loading.set(false);
      fixture.detectChanges();
    }
    expect(button.dataset['state']).toBe('idle');
  });

  it('confirm() shows the tick without a request', () => {
    const { fixture, button } = setup();
    const instance = fixture.debugElement.children[0].injector.get(HlmActionButton);
    instance.confirm();
    fixture.detectChanges();
    expect(button.dataset['state']).toBe('success');
    vi.advanceTimersByTime(1500);
    expect(instance.state()).toBe('idle');
  });
});
