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
