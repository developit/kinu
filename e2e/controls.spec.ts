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

test('accordion peek: keeps the latest steps in view, then folds them away', async ({page}) => {
  await open(page, 'peek');
  const steps = page.locator('#steps');
  const step = (n: number) => steps.getByText(`Step ${n}`, {exact: true});
  const summary = steps.locator('summary');
  const height = () => steps.evaluate((el) => el.getBoundingClientRect().height);
  await expect.poll(height).toBe(56);
  for (let i = 0; i < 5; i++) await page.getByRole('button', {name: 'Add'}).click();
  // The label and four steps, however many there are.
  await expect.poll(height).toBe(140);
  await expect(step(6)).toBeInViewport();
  const below = (await step(3).boundingBox())?.y as number;
  expect(below - ((await summary.boundingBox())?.y as number)).toBeCloseTo(28, -1);

  // Opening shows them all, and it stays open when the job ends.
  await summary.click();
  await expect.poll(height).toBe(196);
  await page.getByRole('button', {name: 'Finish'}).click();
  await expect.poll(height).toBe(196);
  await expect(step(1)).toBeVisible();
  await summary.click();
  await expect.poll(height).toBe(28);
  await expect(step(6)).toBeHidden();
});

test('accordion peek: focus that moves in to a cut off step shows it', async ({page}) => {
  await open(page, 'peek');
  const nested = page.locator('#nested');
  const first = nested.getByText('Helper one');
  await expect(first).not.toBeInViewport();
  await nested.locator('summary').first().focus();
  await page.keyboard.press('Tab');
  await expect(nested.locator('summary').nth(1)).toBeFocused();
  await expect(first).toBeInViewport({ratio: 1});
  await page.keyboard.press('Enter');
  await expect(nested.getByText('Ran').first()).toBeVisible();
});

test('timeline: a state is read out', async ({page, browserName}) => {
  test.skip(browserName !== 'chromium', 'reads the accessibility tree through CDP');
  await open(page, 'timeline');
  const cdp = await page.context().newCDPSession(page);
  const {nodes} = await cdp.send('Accessibility.getFullAXTree');
  expect(nodes.map((node) => node.name?.value)).toContain('Failed');
});

test('table: a ticked row is highlighted, and the first column stays put', async ({page}) => {
  await open(page, 'table');
  const region = page.getByRole('region', {name: 'Photos'});
  const cell = (name: string) => region.getByRole('cell', {name}).first();
  const color = (name: string) => cell(name).evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await color('tram.jpg')).not.toBe(await color('picnic.jpg'));
  await region.getByLabel('tram.jpg').check();
  expect(await color('tram.jpg')).toBe(await color('picnic.jpg'));
  const before = (await cell('tram.jpg').boundingBox())?.x;
  await region.evaluate((el) => el.scrollTo(100, 0));
  expect((await cell('tram.jpg').boundingBox())?.x).toBe(before);
  const views = region.getByRole('columnheader', {name: 'Views'});
  await views.getByRole('button').press('Enter');
  await expect(views).toHaveAttribute('aria-sort', 'ascending');
  await expect(region.getByRole('cell').first()).toHaveText('roof.jpg');
});

test('file input: a dropzone takes files across its whole area', async ({page}) => {
  await open(page, 'file-input');
  const input = page.getByLabel('Photos');
  const {width = 0, height = 0} = (await input.boundingBox()) || {};
  expect(height).toBe(112);
  for (const position of [{x: 8, y: 8}, {x: width - 8, y: height - 8}]) {
    const chooser = page.waitForEvent('filechooser');
    await input.click({position});
    expect((await chooser).isMultiple()).toBe(true);
  }
});

test('radio group cards: the whole card picks, and shows what belongs to it', async ({page}) => {
  await open(page, 'radio-group');
  const field = page.getByLabel('Branch name');
  await expect(field).toBeHidden();
  await page.getByText('Somewhere else').click();
  await expect(field).toBeVisible();
  await page.keyboard.press('ArrowUp');
  await expect(page.getByLabel('Current branch')).toBeChecked();
  await expect(field).toBeHidden();
});

test.describe('date picker', () => {
  const day = (page: Page, name: string, date: string) =>
    page.getByRole('group', {name}).locator(`[value="${date}"]`);

  test('arrow keys move by day and week, and skip disabled days', async ({page}) => {
    await open(page, 'date-picker-edges');
    const at = (date: string) => expect(day(page, 'Range', date)).toBeFocused();
    await page.getByRole('button', {name: 'Before'}).focus();
    // The 1st is a Monday, and those are off.
    await page.keyboard.press('Tab');
    await at('2027-02-02');
    await page.keyboard.press('ArrowLeft');
    await at('2027-02-02');
    await page.keyboard.press('ArrowDown');
    await at('2027-02-09');
    for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowRight');
    await at('2027-02-16');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowUp');
    await at('2027-02-02');
    // Into the next month, in the same column.
    for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowDown');
    await at('2027-03-02');
    await expect(day(page, 'Range', '2027-03-02')).toBeInViewport({ratio: 1});
  });

  test('Tab stops once, on the picked day when there is one', async ({page}) => {
    await open(page, 'date-picker-edges');
    const before = page.getByRole('button', {name: 'Before'});
    const after = page.getByRole('button', {name: 'Clear'});
    // As a click on a month's name does.
    await page.getByRole('group', {name: 'Range'}).focus();
    await page.keyboard.press('Tab');
    await expect(day(page, 'Range', '2027-02-02')).toBeFocused();
    await before.focus();
    await page.keyboard.press('Tab');
    for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Shift+Tab');
    await expect(before).toBeFocused();
    await page.keyboard.press('Tab');
    for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Tab');
    await expect(after).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(day(page, 'Range', '2027-02-23')).toBeFocused();
  });

  test('picks a range in either order, and a third day starts again', async ({page}) => {
    await open(page, 'date-picker-edges');
    const output = page.locator('output');
    await page.getByRole('button', {name: 'Clear'}).click();
    await day(page, 'Range', '2027-03-10').click();
    await expect(output).toHaveText('2027-03-10');
    await day(page, 'Range', '2027-02-25').click();
    await expect(output).toHaveText('2027-02-25 2027-03-10');
    const color = (date: string) =>
      day(page, 'Range', date).evaluate((el) => getComputedStyle(el).backgroundColor);
    const between = await color('2027-02-27');
    expect(await color('2027-03-03')).toBe(between);
    expect(await color('2027-02-24')).not.toBe(between);
    expect(await color('2027-03-11')).not.toBe(between);
    await day(page, 'Range', '2027-03-05').click();
    await expect(output).toHaveText('2027-03-05');
    await expect(page.getByRole('group', {name: 'Range'}).locator(':checked')).toHaveCount(1);
  });

  test('puts days under their weekday, and submits with a form', async ({page}) => {
    await open(page, 'date-picker-edges');
    const column = (el: Element) => Math.round((el as HTMLElement).offsetLeft / ((el as HTMLElement).offsetWidth || 1));
    // February 2 is a Tuesday: second when weeks start on Monday, third on Sunday.
    expect(await day(page, 'Range', '2027-02-02').evaluate(column)).toBe(1);
    expect(await day(page, 'Form', '2027-03-02').evaluate(column)).toBe(2);
    await day(page, 'Form', '2027-03-02').click();
    expect(await page.locator('form').evaluate((form: HTMLFormElement) => new FormData(form).get('day'))).toBe('2027-03-02');
  });
});
