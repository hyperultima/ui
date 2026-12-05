import { CATEGORIES, COMPONENTS, docsUrl, importLine } from './registry';

describe('component registry', () => {
  it('has unique slugs in known categories', () => {
    const slugs = COMPONENTS.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const c of COMPONENTS) expect(CATEGORIES).toContain(c.category);
  });

  it('builds import lines and Spartan docs links from the slug', () => {
    const button = COMPONENTS.find((c) => c.slug === 'button')!;
    expect(importLine(button)).toBe("import { HlmButtonImports } from '@hyperultima/ui/button';");
    expect(docsUrl(button)).toBe('https://www.spartan.ng/components/button');
  });

  it('loads at least one demo, with code, for every entry that has demos', async () => {
    for (const c of COMPONENTS.filter((e) => e.demos)) {
      const demos = await c.demos!();
      expect(demos.length, c.slug).toBeGreaterThan(0);
      for (const d of demos) expect(d.code.trim(), `${c.slug}: ${d.title}`).not.toBe('');
    }
  });
});
