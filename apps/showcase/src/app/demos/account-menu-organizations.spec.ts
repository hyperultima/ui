import { TestBed } from '@angular/core/testing';
import { HlmAccountMenu, type AccountOrganization } from '@hyperultima/ui/account-menu';

const ORGS: AccountOrganization[] = [
  { id: 'acme', name: 'Acme' },
  { id: 'globex', name: 'Globex' },
  { id: 'initech', name: 'Initech' },
];

/** The menu's organization state for these inputs */
const menu = (organizations: AccountOrganization[], current: string | null = null) => {
  const fixture = TestBed.createComponent(HlmAccountMenu);
  fixture.componentRef.setInput('user', { name: 'Ada Lovelace' });
  fixture.componentRef.setInput('organizations', organizations);
  fixture.componentRef.setInput('currentOrganization', current);
  const m = fixture.componentInstance as unknown as {
    shownOrganizations: () => AccountOrganization[] | null;
    hiddenOrganizations: () => AccountOrganization[];
    allOrganizations: { set: (v: boolean) => void };
    onState: (s: string) => void;
  };
  return m;
};

describe('HlmAccountMenu organizations', () => {
  it('shows one organization and keeps the rest behind +n', () => {
    const m = menu(ORGS);
    expect(m.shownOrganizations()?.map((o) => o.id)).toEqual(['acme']);
    expect(m.hiddenOrganizations().map((o) => o.id)).toEqual(['globex', 'initech']);
  });

  it('shows the current organization first', () => {
    const m = menu(ORGS, 'initech');
    expect(m.shownOrganizations()?.map((o) => o.id)).toEqual(['initech']);
    expect(m.hiddenOrganizations().map((o) => o.id)).toEqual(['acme', 'globex']);
  });

  it('has no +n with a single organization, and nothing without any', () => {
    expect(menu(ORGS.slice(0, 1)).hiddenOrganizations()).toEqual([]);
    expect(menu([]).shownOrganizations()).toBeNull();
  });

  it('lists them all after +n is clicked, and goes back to one when closed', () => {
    const m = menu(ORGS, 'globex');
    m.allOrganizations.set(true);
    expect(m.shownOrganizations()?.map((o) => o.id)).toEqual(['globex', 'acme', 'initech']);
    expect(m.hiddenOrganizations()).toEqual([]);
    m.onState('closed');
    expect(m.shownOrganizations()?.map((o) => o.id)).toEqual(['globex']);
  });
});
