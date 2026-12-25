import {expect, type Locator, type Page, test} from '@playwright/test';

const open = async (page: Page, example: string) => {
  await page.goto(`#${example}`);
  await expect(page.locator('body > *').first()).toBeAttached();
};

/** The item a screen reader announces while focus stays in the input. */
const announced = (input: Locator) =>
  input.evaluate((el) => el.ariaActiveDescendantElement?.textContent);

for (const dir of ['ltr', 'rtl'])
  test(`tabs: arrow keys move between tabs and skip disabled ones (${dir})`, async ({page}) => {
    await open(page, 'tabs-keys');
    const tab = (name: string) => page.getByRole('tablist', {name: dir}).getByRole('tab', {name});
    const [forward, back] = dir === 'ltr' ? ['ArrowRight', 'ArrowLeft'] : ['ArrowLeft', 'ArrowRight'];
    await tab('One').focus();
    await page.keyboard.press(forward);
    await expect(tab('Three')).toBeFocused();
    await page.keyboard.press(forward);
    await expect(tab('Three')).toBeFocused();
    await page.keyboard.press(back);
    await expect(tab('One')).toBeFocused();
  });

test('combobox: announces its list and the highlighted option', async ({page}) => {
  await open(page, 'combobox');
  const input = page.getByRole('combobox', {name: 'Fruit'});
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await input.focus();
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('listbox').getByRole('option')).toHaveCount(3);
  expect(await announced(input)).toBe('Apple');
  await page.keyboard.press('ArrowDown');
  expect(await announced(input)).toBe('Banana');
  await page.keyboard.press('Escape');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
});

test('listbox: announces the highlighted and the chosen item', async ({page}) => {
  await open(page, 'listbox');
  const input = page.locator('[k="listbox-input"]');
  await input.focus();
  await page.keyboard.press('ArrowDown');
  expect(await announced(input)).toBe('Apple');
  await page.keyboard.press('Enter');
  await expect(page.locator('[k="item"]').first()).toHaveAttribute('aria-current', 'true');
});

for (const example of ['button', 'checkbox', 'chip', 'item', 'list', 'radio-group', 'scroll-area', 'select', 'switch', 'tabs', 'toggle', 'tree'])
  test(`${example}: is reached by Tab, and shows a focus ring`, async ({page}) => {
    await open(page, example);
    await page.keyboard.press('Tab');
    const ring = await page.evaluate(() => {
      const {outlineStyle, outlineWidth, outlineColor, boxShadow} = getComputedStyle(document.activeElement!);
      if (document.activeElement === document.body) return 'nothing focused';
      const outline = outlineStyle !== 'none' && parseFloat(outlineWidth) >= 2 && outlineColor !== 'rgba(0, 0, 0, 0)';
      return outline || boxShadow !== 'none';
    });
    expect(ring).toBe(true);
  });

test('chip: is a button only when it does something', async ({page}) => {
  await open(page, 'chips');
  await expect(page.getByRole('button')).toHaveText(['onClick', 'commandFor', 'commandfor']);
  await expect(page.getByText('plain')).not.toHaveAttribute('type');
});
