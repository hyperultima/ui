import { Component } from '@angular/core';
import { HlmAvatarImports } from '@hyperultima/ui/avatar';
import type { Demo } from '../common/registry/registry';

/** Template of the "Image and fallback" example, rendered and shown as code. */
const imageAndFallbackTemplate = `
<hlm-avatar>
  <img hlmAvatarImage src="https://github.com/spartan-ng.png" alt="spartan" />
  <span hlmAvatarFallback>SP</span>
</hlm-avatar>
<hlm-avatar>
  <img hlmAvatarImage src="/missing.png" alt="Asha Rao" />
  <span hlmAvatarFallback>AR</span>
</hlm-avatar>
<hlm-avatar-group>
  <hlm-avatar><span hlmAvatarFallback>AB</span></hlm-avatar>
  <hlm-avatar><span hlmAvatarFallback>CD</span></hlm-avatar>
  <hlm-avatar-group-count>+3</hlm-avatar-group-count>
</hlm-avatar-group>
`;

/** avatar: Image and fallback example. */
@Component({
  imports: [HlmAvatarImports],
  template: imageAndFallbackTemplate,
})
class AvatarImageAndFallbackDemo {}

export const demos: Demo[] = [
  {
    title: 'Image and fallback',
    component: AvatarImageAndFallbackDemo,
    code: imageAndFallbackTemplate,
  },
];
