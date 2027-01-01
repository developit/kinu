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
    await expect(tab('One')).toBeFocused();
    await page.keyboard.press(back);
    await expect(tab('Three')).toBeFocused();
  });

test('tabs: Tab stops once, on the selected tab, in both directions', async ({page}) => {
  await open(page, 'tabs-keys');
  const button = (name: string) => page.getByRole('button', {name});
  const two = page.getByRole('tablist', {name: 'second selected'}).getByRole('tab', {name: 'Two'});
  await button('After rtl').focus();
  await page.keyboard.press('Tab');
  await expect(two).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Tab');
  await expect(button('End')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(two).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(button('After rtl')).toBeFocused();
});

test('field: the focused control is described by its FieldDescription', async ({page, browserName}) => {
  await open(page, 'field-description');
  const described = (input: Locator) => input.evaluate((el) => el.ariaDescribedByElements?.map((d) => d.textContent));
  const email = page.getByRole('textbox', {name: 'Email'});
  const name = page.getByRole('textbox', {name: 'Name'});
  await email.focus();
  expect(await described(email)).toEqual(['Never shared.']);
  if (browserName === 'chromium') {
    // What the browser hands to a screen reader.
    const cdp = await page.context().newCDPSession(page);
    const {nodes} = await cdp.send('Accessibility.getFullAXTree');
    expect(nodes.find((node) => node.name?.value === 'Email' && node.role?.value === 'textbox')?.description?.value).toBe(
      'Never shared.',
    );
  }
  // One that goes and comes back is picked up again.
  await email.fill('a');
  await expect(page.getByText('Never shared.')).toHaveCount(0);
  await email.fill('b');
  await name.focus();
  expect(await described(name)).toEqual(['My own.']);
  await email.focus();
  expect(await described(email)).toEqual(['Never shared.']);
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
  const input = page.locator('[k="listbox-input"]').first();
  await input.focus();
  await page.keyboard.press('ArrowDown');
  expect(await announced(input)).toBe('Apple');
  await page.keyboard.press('Enter');
  await expect(page.locator('[k="item"]').first()).toHaveAttribute('aria-current', 'true');
});

for (const example of ['button', 'checkbox', 'chip', 'item', 'list', 'radio-group', 'rating', 'scroll-area', 'select', 'switch', 'tabs', 'tags-input', 'toggle', 'tree'])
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
});
