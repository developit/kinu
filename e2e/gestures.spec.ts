import {expect, type Page, test} from '@playwright/test';

const open = async (page: Page, example: string) => {
  await page.goto(`#${example}`);
  await expect(page.locator('body > *').first()).toBeAttached();
};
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
