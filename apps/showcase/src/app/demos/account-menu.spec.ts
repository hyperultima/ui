import { describe, expect, it } from 'vitest';
import { mapLauncherApp } from '@hyperultima/ui/account-menu';

describe('mapLauncherApp', () => {
  it('reads the light and dark icons in snake_case', () => {
    const app = mapLauncherApp({
      id: 1,
      name: 'Files',
      url: 'https://files.example.com',
      icon_url: 'https://files.example.com/icon.svg',
      icon_dark_url: 'https://files.example.com/icon-dark.svg',
    });
    expect(app.iconUrl).toBe('https://files.example.com/icon.svg');
    expect(app.iconDarkUrl).toBe('https://files.example.com/icon-dark.svg');
  });

  it('accepts camelCase and the image_* names', () => {
    expect(mapLauncherApp({ id: 'a', iconDarkUrl: 'd.svg' }).iconDarkUrl).toBe('d.svg');
    expect(mapLauncherApp({ id: 'a', image_dark_url: 'd.svg' }).iconDarkUrl).toBe('d.svg');
  });

  it('has no dark icon when the item has none', () => {
    expect(mapLauncherApp({ id: 'a', icon_url: 'l.svg' }).iconDarkUrl).toBeNull();
  });
});
