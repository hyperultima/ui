import { booleanAttribute, ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, input, signal, untracked } from '@angular/core';
import { buttonVariants, type ButtonVariants } from '@hyperultima/ui/button';
import { classes } from '@hyperultima/ui/utils';

/** What the button is showing: its own icon, a spinner while a request runs, or the tick. */
export type HlmActionButtonState = 'idle' | 'loading' | 'success';

/**
 * A button for an action with a result. While `loading` is true it is disabled
 * and shows a circular progress icon in place of its icon; when `loading`
 * ends it draws a tick, then goes back to the normal button. The tick only
 * follows a request the user started by clicking this button (also Enter in
 * its form): a request started by code (first load, another button) ends
 * without it. For an action without a request (copy to clipboard), call
 * `confirm()` to show the tick.
 *
 * Put the button's own icon in as `<ng-icon>`: it sits on the left of the text
 * (text buttons must have one) or alone (icon buttons, `size="icon"`). Set
 * `failed` when the request failed to skip the tick (and show the error your
 * own way, e.g. a toast).
 *
 * ```html
 * <button hlmActionBtn [loading]="saving()" (click)="save()">
 *   <ng-icon name="lucideSave" /> Save
 * </button>
 * ```
 */
@Component({
  selector: 'button[hlmActionBtn]',
  exportAs: 'hlmActionBtn',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-slot': 'button',
    '[attr.data-state]': 'state()',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.disabled]': 'disabled() || state() !== "idle" ? "" : null',
    '[attr.aria-busy]': 'state() === "loading" ? "true" : null',
    '(click)': '_clicked = true',
  },
  template: `
    <span
      aria-hidden="true"
      class="relative inline-grid shrink-0 place-items-center *:col-start-1 *:row-start-1"
      [class]="slot()"
    >
      <span
        class="inline-flex transition-all duration-200"
        [class]="state() === 'idle' ? 'scale-100 opacity-100' : 'scale-50 opacity-0'"
      >
        <ng-content select="ng-icon" />
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        class="size-full transition-opacity duration-200 motion-safe:animate-spin"
        [class]="state() === 'loading' ? 'opacity-100' : 'opacity-0'"
      >
        <circle cx="12" cy="12" r="9" class="opacity-20" />
        <path d="M12 3a9 9 0 0 1 9 9" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-full"
      >
        <path
          d="M5 12.5l4.5 4.5L19 7.5"
          class="[stroke-dasharray:24] transition-[stroke-dashoffset] duration-300 ease-out"
          [class]="state() === 'success' ? '[stroke-dashoffset:0]' : '[stroke-dashoffset:24]'"
        />
      </svg>
    </span>
    <ng-content />
  `,
})
export class HlmActionButton {
  private readonly _destroyRef = inject(DestroyRef);
  private _timer: ReturnType<typeof setTimeout> | undefined;
  /** The user clicked the button since the last request started. */
  protected _clicked = false;
  /** The running request was started by a click on this button, so it may end with the tick. */
  private _byUser = false;

  /** True while the request runs. The tick follows when it turns false again, if a click started it. */
  readonly loading = input(false, { transform: booleanAttribute });
  /** Set with the end of `loading` when the request failed: no tick, back to idle. */
  readonly failed = input(false, { transform: booleanAttribute });
  /** Disables the button for good (not the busy state). */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** How long the tick stays, in milliseconds. */
  readonly successMs = input(1400);
  readonly variant = input<ButtonVariants['variant']>('default');
  readonly size = input<ButtonVariants['size']>('default');

  private readonly _state = signal<HlmActionButtonState>('idle');
  /** What the button shows now. */
  readonly state = this._state.asReadonly();

  /** Size of the icon slot, following the button size. */
  protected readonly slot = computed(() => {
    const size = this.size() ?? 'default';
    if (size === 'xs' || size === 'icon-xs') return 'size-3';
    if (size === 'sm') return 'size-3.5';
    return 'size-4';
  });

  constructor() {
    classes(() => buttonVariants({ variant: this.variant(), size: this.size() }));

    effect(() => {
      const loading = this.loading();
      untracked(() => {
        if (loading) {
          // A click just before (or a confirm dialog after it) makes this the user's request
          this._byUser = this._clicked;
          this._clicked = false;
          this._set('loading');
        } else if (this._state() === 'loading') {
          if (this.failed() || !this._byUser) this._set('idle');
          else this.confirm();
        }
      });
    });
    this._destroyRef.onDestroy(() => clearTimeout(this._timer));
  }

  /** Shows the tick for `successMs`, then goes back to idle. Use it for actions without a request. */
  confirm() {
    this._set('success');
    this._timer = setTimeout(() => this._set('idle'), this.successMs());
  }

  /** Changes the state and cancels any pending return to idle. */
  private _set(state: HlmActionButtonState) {
    clearTimeout(this._timer);
    this._state.set(state);
  }
}
