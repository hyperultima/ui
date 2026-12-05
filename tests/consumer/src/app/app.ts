import { ApplicationConfig, Component, provideBrowserGlobalErrorListeners } from '@angular/core';
import { HlmButtonImports } from '@hyperultima/ui/button';
import { HlmCardImports } from '@hyperultima/ui/card';
import { HlmSpinnerImports } from '@hyperultima/ui/spinner';
import { HlmToasterImports } from '@hyperultima/ui/sonner';
import { provideSpartanHlm } from '@hyperultima/ui/utils';
import { ENTRY_POINTS } from './entry-points';

/** Providers an app sets up to use the kit. */
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideSpartanHlm()],
};

/** Uses a few components; entry-points.ts pulls in every other one. */
@Component({
  selector: 'app-root',
  imports: [HlmButtonImports, HlmCardImports, HlmSpinnerImports, HlmToasterImports],
  template: `
    <section hlmCard>
      <button hlmBtn variant="outline">Save</button>
      <hlm-spinner />
    </section>
    <hlm-toaster />
  `,
})
export class App {
  /** Every entry point's exports, so the build compiles and links all of them. */
  protected readonly entryPoints = ENTRY_POINTS;
}
