import {expect, type Locator, type Page, test} from '@playwright/test';

const open = async (page: Page, example: string) => {
  await page.goto(`#${example}`);
  await expect(page.locator('body > *').first()).toBeAttached();
};
const box = async (el: Locator) => (await el.boundingBox())!;
const drag = async (page: Page, from: [number, number], to: [number, number]) => {
  await page.mouse.move(...from);
  await page.mouse.down();
  await page.mouse.move((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, {steps: 4});
  await page.mouse.move(...to, {steps: 4});
};

test.describe('split', () => {
  for (const dir of ['ltr', 'rtl']) {
    test(`the divider follows the pointer over an iframe, and stops at each pane's minimum (${dir})`, async ({page}) => {
      await open(page, 'split-nested');
      await page.evaluate((dir) => (document.dir = dir), dir);
      const root = await box(page.locator('[k="split"]'));
      const first = page.locator('#first');
      const at = (px: number) => (dir === 'ltr' ? root.x + px : root.x + root.width - px);
      const edge = async (px: number) => expect.poll(async () => Math.abs((await box(first)).width - px)).toBeLessThan(3);
      // 80 of 640px kept at each end, and a quarter of the rest.
      await edge(200);
      await drag(page, [at(200), root.y + 50], [at(400), root.y + 150]);
      await edge(400);
      await page.mouse.move(at(639), root.y + 50, {steps: 3});
      await edge(560);
      await page.mouse.up();
      await page.mouse.move(at(100), root.y + 50);
      await edge(560);
      await page.mouse.dblclick(at(560), root.y + 50);
      await edge(200);
    });
  }

  for (const dir of ['ltr', 'rtl']) {
    test(`follows a finger that first moves down, and says when it lifts (${dir})`, async ({page}) => {
      await open(page, 'split-nested');
      await page.evaluate((dir) => (document.dir = dir), dir);
      const root = await box(page.locator('[k="split"]'));
      const first = page.locator('#first');
      const handle = page.locator('[k="split-handle"]');
      await handle.evaluate((el) => el.addEventListener('change', () => (el.title = (el as HTMLInputElement).value)));
      const touch = (type: string, px: number) =>
        handle.dispatchEvent(type, {
          pointerType: 'touch',
          bubbles: true,
          clientX: dir === 'ltr' ? root.x + px : root.x + root.width - px,
        });
      for (const px of [200, 320, 400]) await touch('pointermove', px);
      await expect.poll(async () => Math.abs((await box(first)).width - 400)).toBeLessThan(3);
      await expect(handle).not.toHaveAttribute('title', /./);
      await touch('pointerup', 320);
      await expect.poll(async () => Math.abs((await box(first)).width - 320)).toBeLessThan(3);
      await expect(handle).toHaveAttribute('title', /^50/);
    });
  }

  test('arrow keys move it, and the panes beside it still take clicks', async ({page}) => {
    await open(page, 'split');
    const handle = page.getByRole('slider', {name: 'Resize files'});
    const pane = page.getByText('Files');
    const before = (await box(pane)).width;
    await handle.focus();
    for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await box(pane)).width).toBeGreaterThan(before + 5);
    await pane.click({timeout: 1000});
  });
});

test.describe('swipe item', () => {
  for (const dir of ['ltr', 'rtl']) {
    test(`lifting a finger past half an action presses it, and focus brings one into view (${dir})`, async ({page}) => {
      await page.addInitScript((dir) => addEventListener('DOMContentLoaded', () => (document.dir = dir)), dir);
      await open(page, 'swipe-item');
      const row = page.locator('[k="swipe-item"]').first();
      const pin = row.getByRole('button', {name: 'Pin'});
      const toast = page.locator('[k="toast"]');
      const width = (await box(pin)).width;
      const content = () =>
        row.evaluate((el) => Math.round(el.children[1].getBoundingClientRect().x - el.getBoundingClientRect().x));
      await expect.poll(content).toBe(0);
      /* Playwright has no touch drag. Without snapping, the row stays where a finger would hold it. */
      const letGoAt = (by: number) =>
        row.evaluate((el, by) => {
          Object.assign((el as HTMLElement).style, {scrollSnapType: 'none', scrollBehavior: 'auto'});
          el.scrollLeft += by;
          el.children[1].dispatchEvent(new Event('touchend', {bubbles: true}));
          (el as HTMLElement).style.scrollSnapType = '';
        }, by * (dir === 'ltr' ? 1 : -1));
      await letGoAt(width * -0.4);
      await expect.poll(content).toBe(0);
      await expect(toast).toHaveCount(0);
      await letGoAt(width * -0.6);
      await expect(toast).toHaveText('Pinned “Weekly report”');
      await expect.poll(content).toBe(0);
      await letGoAt(width * 0.6);
      await expect(page.locator('[k="swipe-item"]')).toHaveCount(2);

      const next = page.locator('[k="swipe-item"]').first().getByRole('button', {name: 'Archive'});
      await next.focus();
      await expect(next).toBeInViewport({ratio: 0.95});
      // Tapping the row now is not a swipe, and leaving puts it back.
      await next.evaluate((el) => el.dispatchEvent(new Event('touchend', {bubbles: true})));
      await expect(page.locator('[k="swipe-item"]')).toHaveCount(2);
      await next.blur();
      await expect(next).not.toBeInViewport();
      await next.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('[k="swipe-item"]')).toHaveCount(1);
    });
  }
});

test('toast: stays until it is replaced, in place, or hidden', async ({page}) => {
  await open(page, 'toast-pending');
  const toast = page.locator('[k="toast"]');
  const press = (name: string) => page.getByRole('button', {name}).click();
  await press('Save');
  await expect(toast).toHaveText('Saving');
  const node = await toast.elementHandle();
  await press('Finish');
  await expect(toast).toHaveText('Saved');
  expect(await toast.evaluate((el, node) => el === node, node)).toBe(true);
  await expect(toast).toHaveCount(0);
  await press('Save');
  await expect(toast).toHaveText('Saving');
  await press('Hide');
  await expect(toast).toHaveCount(0);
});
