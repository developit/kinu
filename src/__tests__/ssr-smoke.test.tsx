import {describe, expect, it} from 'vitest';
import renderToString from 'preact-render-to-string';
import {Dialog, DialogContent, DialogTrigger} from '../components/dialog';
import {Drawer, DrawerContent, DrawerTrigger} from '../components/drawer';

describe('ssr smoke test', () => {
  it('renders dialog trigger without a DOM', () => {
    expect(() =>
      renderToString(
        <Dialog>
          <DialogTrigger>
            <button type="button">Open</button>
          </DialogTrigger>
          <DialogContent />
        </Dialog>,
      ),
    ).not.toThrow();
  });

  it('renders drawer without wrapper elements', () => {
    const html = renderToString(
      <Drawer>
        <DrawerTrigger>
          <button type="button">Open</button>
        </DrawerTrigger>
        <DrawerContent>
          <p>Body</p>
        </DrawerContent>
      </Drawer>,
    );
    expect(html).toContain('k="drawer-content"');
    expect(html).not.toContain('drawer-rail');
    expect(html).not.toContain('drawer-panel');
  });
});
