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

test('listbox in a dialog: Enter runs the first match, or the one the arrow keys reached', async ({page}) => {
  await open(page, 'command-palette');
  await page.getByRole('button', {name: 'Open'}).click();
  const input = page.locator('[k="listbox-input"]');
  const ran = page.locator('output');
  await expect(input).toBeFocused();
  await page.keyboard.type('t');
  await page.keyboard.press('Enter');
  await expect(ran).toHaveText('Two');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(input).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(ran).toHaveText('Three');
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

for (const dir of ['ltr', 'rtl'])
  test(`rating: a click picks the star under it, ${dir}`, async ({page}) => {
    await open(page, 'rating');
    await page.evaluate((dir) => { document.dir = dir; }, dir);
    const rating = page.locator('[k="rating"]').first();
    const {x, y, width, height} = (await rating.boundingBox())!;
    // Firefox's box is wider than its stars: half a star early, half late.
    const star = height;
    const first = x + (width - 5 * star) / 2;
    for (const n of [1, 5, 2, 4, 3])
      for (const at of [0.15, 0.85]) {
        const slot = dir === 'ltr' ? n - 1 : 5 - n;
        await page.mouse.click(first + (slot + at) * star, y + height / 2);
        await expect(rating, `star ${n} at ${at}`).toHaveValue(`${n}`);
      }
    await page.keyboard.press('ArrowUp');
    await expect(rating).toHaveValue('4');
  });

test('tags input: adds with Enter, and removes with a click or from the keyboard', async ({page}) => {
  await open(page, 'tags-input');
  const tags = page.getByRole('group', {name: 'Tags', exact: true}).getByRole('checkbox');
  const input = page.getByRole('textbox', {name: 'Add a tag'}).first();
  await input.fill('css');
  await page.keyboard.press('Enter');
  await expect(tags).toHaveCount(3);
  await expect(input).toHaveValue('');
  await tags.first().click();
  await expect(tags).toHaveCount(2);
  await input.focus();
  await page.keyboard.press('Backspace');
  await expect(tags.last()).toBeFocused();
  await page.keyboard.press('Backspace');
  await expect(tags).toHaveCount(1);
  await expect(tags).toBeFocused();
  await expect(tags).toHaveAttribute('value', 'frontend');
});

test('scroll area: stick follows new content until the user scrolls up', async ({page}) => {
  await open(page, 'scroll-area');
  const log = page.getByRole('log', {name: 'Example log'});
  const fromEnd = () =>
    log.evaluate((el) => Math.round(el.getBoundingClientRect().bottom - el.firstElementChild!.getBoundingClientRect().bottom));
  const before = await fromEnd();
  await page.getByRole('button', {name: 'Add a line'}).click();
  await expect(log).toContainText('Log line 6');
  expect(await fromEnd()).toBe(before);
  await log.evaluate((el) => el.scrollBy(0, -40));
  const top = await log.evaluate((el) => el.firstElementChild!.getBoundingClientRect().top);
  await page.getByRole('button', {name: 'Add a line'}).click();
  await expect(log).toContainText('Log line 7');
  expect(await log.evaluate((el) => el.firstElementChild!.getBoundingClientRect().top)).toBeCloseTo(top, 0);
});
