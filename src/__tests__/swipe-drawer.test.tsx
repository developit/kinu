// @vitest-environment jsdom
import {describe, expect, it, vi} from 'vitest';
import {render} from 'preact';
import {Drawer, DrawerContent} from '../components/drawer';

// Regression: Drawer never installed the swipe helper, so on a page with no
// other swipe-capable component a dismiss-fling left an invisible modal open.
describe('Drawer swipe dismissal (no other components on the page)', () => {
  it('closes once the content settles at its dismissed edge', () => {
    // Coarse-pointer layout: CSS sets --swipe: y on the drawer content (the only
    // signal the helper reads), so stand in for the media query by stubbing it.
    const real = getComputedStyle;
    vi.stubGlobal('getComputedStyle', (el: Element) => {
      const cs = real(el);
      return el.matches('[k="drawer-content"]')
        ? {...cs, getPropertyValue: (p: string) => (p === '--swipe' ? 'y' : cs.getPropertyValue(p))}
        : cs;
    });

    const root = document.createElement('div');
    document.body.append(root);
    render(
      <Drawer id="d">
        <DrawerContent>hi</DrawerContent>
      </Drawer>,
      root,
    );

    const dialog = root.querySelector('dialog')!;
    dialog.close = vi.fn(() => dialog.removeAttribute('open'));
    dialog.setAttribute('open', '');
    expect(dialog.open).toBe(true);

    dialog.scrollTop = 0;
    dialog.dispatchEvent(new Event('scrollend'));
    expect(dialog.close).toHaveBeenCalled();
    expect(dialog.open).toBe(false);

    vi.unstubAllGlobals();
  });
});
