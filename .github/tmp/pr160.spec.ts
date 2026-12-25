import {expect, test} from '@playwright/test';

test('pr160: changed components', async ({page, browser, browserName}) => {
  await page.goto('#pr160');
  const fill = (id: string) => page.locator(id).evaluate((el) => (el as HTMLElement).style.getPropertyValue('--progress'));
  expect([await fill('#controlled'), await fill('#min'), await fill('#free')]).toEqual(['20%', '50%', '20%']);
  await page.click('#set');
  await expect.poll(() => fill('#controlled')).toBe('80%');
  await page.focus('#free');
  await page.keyboard.press('ArrowRight');
  expect(await fill('#free')).toBe('21%');

  const details = page.locator('#c');
  await expect(details).not.toContainText('Details');
  const closed = (await details.boundingBox())!.height;
  await page.click('#fold');
  await expect(details).toHaveAttribute('open');
  await expect(page.getByText('Body')).toBeVisible();
  console.log('collapsible height closed', closed, 'open', (await details.boundingBox())!.height);

  await page.click('#b');
  await expect(page.locator('#a')).not.toHaveAttribute('aria-pressed');
  await expect(page.locator('#b')).toHaveAttribute('aria-pressed', 'true');
  await page.click('#x');
  await expect(page.locator('#log')).toHaveText('x');
  await page.click('#chip', {position: {x: 6, y: 6}});
  await expect(page.locator('#log')).toHaveText('x chip');
  console.log('IMG', browserName, (await page.screenshot({clip: {x: 0, y: 0, width: 360, height: 420}})).toString('base64'));
});

test('pr160: an alert made from Dialog', async ({page, browser, browserName}) => {
  await page.goto('#pr160');
  const native = await page.evaluate(() => 'closedBy' in HTMLDialogElement.prototype);
  console.log('ENGINE', browserName, browser.version(), 'native closedby:', native);
  const dialog = page.getByRole('alertdialog');
  await page.click('#ask');
  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});
