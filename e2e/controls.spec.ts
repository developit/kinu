import {expect, type Page, test} from '@playwright/test';

const open = async (page: Page, example: string) => {
  await page.goto(`#${example}`);
  await expect(page.locator('body > *').first()).toBeAttached();
};

test.describe('combobox', () => {
  test('filters, takes arrow keys, and Enter picks', async ({page}) => {
    await open(page, 'combobox');
    const input = page.locator('[k="combobox-input"]');
    const list = page.locator('[k="combobox-list"]');
    await input.focus();
    await expect(list).toBeVisible();
    await expect(input).toBeFocused();
    await page.keyboard.type('an');
    await expect(list.getByText('Apple')).toBeHidden();
    await expect(list.locator('[selected]:visible')).toHaveText('Banana');
    await page.keyboard.press('ArrowDown');
    await expect(list.locator('[selected]:visible')).toHaveText('Orange');
    await expect(input).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(input).toHaveValue('Orange');
    await expect(list).toBeHidden();
  });

  test('picks with a click, and closes on blur or Escape', async ({page}) => {
    await open(page, 'combobox');
    const input = page.locator('[k="combobox-input"]');
    const list = page.locator('[k="combobox-list"]');
    await input.click();
    await list.getByText('Banana').click();
    await expect(input).toHaveValue('Banana');
    await expect(list).toBeHidden();
    await input.click();
    await expect(list).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(list).toBeHidden();
    await input.click();
    await expect(list).toBeVisible();
    await page.mouse.click(600, 600);
    await expect(list).toBeHidden();
  });
});

test('combobox in a dialog: takes the same keys, and Escape closes only the list', async ({page}) => {
  await open(page, 'combobox-in-dialog');
  await page.getByRole('button', {name: 'Open'}).click();
  const input = page.locator('[k="combobox-input"]');
  const list = page.locator('[k="combobox-list"]');
  await input.click();
  await expect(list).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  await page.keyboard.type('a');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('Banana');
  await page.keyboard.press('Escape');
  await expect(input).toBeHidden();
});

test('listbox: filters, and arrow keys and Enter pick from the input', async ({page}) => {
  await open(page, 'listbox');
  const items = page.locator('[k="item"]');
  await page.locator('[k="listbox-input"]').first().focus();
  await page.keyboard.type('e');
  await expect(items.getByText('Banana')).toBeHidden();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.locator('[k="item"][selected]')).toHaveText('Cherry');
});

test('list: arrow keys move between items', async ({page}) => {
  await open(page, 'list');
  const items = page.locator('[k="list"]').first().locator('[k="item"]');
  await items.first().focus();
  await page.keyboard.press('ArrowDown');
  await expect(items.nth(1)).toBeFocused();
  // Past the separator.
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(items.nth(3)).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Enter');
  await expect(items.nth(2)).toHaveAttribute('selected');
});

test('select: takes a value from the keyboard', async ({page}) => {
  await open(page, 'select');
  const select = page.getByLabel('Choose a fruit');
  await select.focus();
  await page.keyboard.type('g');
  await expect(select).toHaveValue('grape');
});

for (const example of ['checkbox', 'switch'])
  test(`${example}: Space toggles it`, async ({page}) => {
    await open(page, example);
    const input = page.locator(`[k="${example}"]`).first();
    await input.focus();
    await page.keyboard.press('Space');
    await expect(input).toBeChecked();
    await page.keyboard.press('Space');
    await expect(input).not.toBeChecked();
  });

test('radio group: arrow keys move the choice', async ({page}) => {
  await open(page, 'radio-group');
  await page.getByLabel('Option 1').focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByLabel('Option 2')).toBeChecked();
  await expect(page.getByLabel('Option 2')).toBeFocused();
});

test('slider: arrow keys move it, and the track follows', async ({page}) => {
  await open(page, 'slider');
  const slider = page.locator('[k="slider"]').first();
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('51');
  await expect(slider).toHaveCSS('--progress', '51%');
});

test('toggle: Space presses and releases it', async ({page}) => {
  await open(page, 'toggle');
  const toggle = page.getByRole('button', {name: 'Bold'});
  await toggle.focus();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Space');
  await expect(toggle).not.toHaveAttribute('aria-pressed', 'true');
});

test('tabs: choosing a tab shows its panel', async ({page}) => {
  await open(page, 'tabs');
  await page.getByText('Second', {exact: true}).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[k="tab-panel"]')).toHaveText('Second tab panel.');
});

test('accordion: opens from the keyboard, one at a time', async ({page}) => {
  await open(page, 'accordion');
  await page.getByText('More Info').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText(/^Hidden content/)).toBeVisible();
  await page.getByText('Second Item').click();
  await expect(page.getByText('Other hidden content')).toBeVisible();
  await expect(page.getByText(/^Hidden content/)).toBeHidden();
});

test('collapsible: follows `open`', async ({page}) => {
  await open(page, 'collapsible');
  const content = page.getByText('This content can be');
  await expect(content).toBeVisible();
  await page.getByRole('button', {name: 'Hide Details'}).click();
  await expect(content).toBeHidden();
  await page.getByRole('button', {name: 'Show Details'}).click();
  await expect(content).toBeVisible();
});

test('carousel: Next and Previous move one slide', async ({page}) => {
  await open(page, 'carousel');
  const slide = (n: number) => page.getByText(`Slide ${n}`);
  await page.locator('[k="carousel-next"]').click();
  await expect(slide(2)).toBeInViewport({ratio: 0.9});
  await expect(slide(1)).not.toBeInViewport({ratio: 0.1});
  await page.locator('[k="carousel-previous"]').click();
  await expect(slide(1)).toBeInViewport({ratio: 0.9});
});

test('chip: its button removes it without selecting it', async ({page}) => {
  await open(page, 'chip');
  const chips = page.locator('[k="chip"]');
  await page.locator('[k="chip-button"]').first().click();
  await expect(chips.first()).toContainText('Preact');
  await expect(chips.first()).not.toHaveAttribute('selected');
});

test('tree: groups open and close from the keyboard', async ({page}) => {
  await open(page, 'tree');
  await page.getByText('lib', {exact: true}).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('commands.ts')).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.getByText('commands.ts')).toBeHidden();
});

test('otp input: keeps only the digits that fit', async ({page}) => {
  await open(page, 'otp-input');
  const input = page.getByLabel('Verification code');
  await input.focus();
  await page.keyboard.type('12a34567');
  await expect(input).toHaveValue('123456');
});

test('buttons inside a form do not submit it', async ({page}) => {
  await open(page, 'buttons-in-form');
  for (const button of await page.getByRole('button').all()) await button.click();
  await expect(page.locator('form')).toHaveAttribute('data-submits', '0');
});

test('every single-line field has the look of Input', async ({page}) => {
  await open(page, 'inputs');
  const looks = await page.locator('input, select').evaluateAll((fields: HTMLElement[]) =>
    fields.map((field) => {
      const s = getComputedStyle(field);
      return [field.offsetHeight, s.fontFamily, s.fontSize, s.border, s.borderRadius, s.backgroundColor].join();
    }),
  );
  expect(looks).toHaveLength(7);
  expect(new Set(looks).size, looks.join('\n')).toBe(1);
});
