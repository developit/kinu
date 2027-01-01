import {expect, type Page, test} from '@playwright/test';

const open = async (page: Page) => {
  await page.goto('#menubar-keys');
  await page.reload();
};
const press = async (page: Page, ...keys: string[]) => {
  for (const key of keys) await page.keyboard.press(key);
};
const bar = (page: Page, dir = 'ltr') => {
  const nav = page.getByRole('navigation', {name: dir});
  return {
    top: (name: string) => nav.locator('[k="menubar-item"]', {hasText: name}),
    item: (name: string) => nav.locator('[k="item"]', {hasText: name}),
    menus: nav.locator(':popover-open'),
  };
};

for (const dir of ['ltr', 'rtl'])
  test(`menubar ${dir}: arrows move along it, skip disabled items and wrap`, async ({page}) => {
    await open(page);
    const {top, menus} = bar(page, dir);
    const [forward, back] = dir === 'ltr' ? ['ArrowRight', 'ArrowLeft'] : ['ArrowLeft', 'ArrowRight'];
    await top('File').focus();
    await press(page, forward);
    await expect(top('View')).toBeFocused();
    await press(page, forward, forward);
    await expect(top('File')).toBeFocused();
    await press(page, back);
    await expect(top('Help')).toBeFocused();
    await expect(menus).toHaveCount(0);
  });

test('menubar: Down opens a menu, Escape closes it and returns', async ({page}) => {
  await open(page);
  const {top, item, menus} = bar(page);
  await top('File').focus();
  await press(page, 'ArrowDown');
  await expect(item('Open')).toBeFocused();
  await press(page, 'Escape');
  await expect(menus).toHaveCount(0);
  await expect(top('File')).toBeFocused();
});

test('menubar: with a menu open, arrows open the next one', async ({page}) => {
  await open(page);
  const {top, item, menus} = bar(page);
  await top('File').focus();
  // Enter leaves focus on the menu itself, rather than an item.
  await press(page, 'Enter', 'ArrowRight');
  await expect(item('Zoom')).toBeFocused();
  await expect(menus).toHaveCount(1);
  await press(page, 'ArrowLeft');
  await expect(item('Open')).toBeFocused();
  // Help has no menu, so it takes focus without being activated.
  await press(page, 'ArrowLeft');
  await expect(top('Help')).toBeFocused();
  await expect(menus).toHaveCount(0);
  await expect(page.locator('[k="toast"]')).toHaveCount(0);
});

test('menubar: a submenu opens and closes before the bar moves', async ({page}) => {
  await open(page);
  const {top, item, menus} = bar(page);
  await top('File').focus();
  await press(page, 'ArrowDown', 'ArrowDown', 'ArrowRight');
  await expect(item('Copy link')).toBeFocused();
  await press(page, 'ArrowLeft');
  await expect(item('Share')).toBeFocused();
  await expect(menus).toHaveCount(1);
  await press(page, 'ArrowRight', 'ArrowRight');
  await expect(item('Zoom')).toBeFocused();
  await expect(menus).toHaveCount(1);
});

test('menubar: Tab leaves it in one step, in both directions', async ({page}) => {
  await open(page);
  const {top} = bar(page);
  await top('File').focus();
  await press(page, 'ArrowRight', 'Tab');
  // The text field is its own Tab stop, and here the next one.
  await expect(page.getByRole('navigation', {name: 'ltr'}).getByRole('textbox')).toBeFocused();
  await press(page, 'Shift+Tab');
  await expect(top('Help')).toBeFocused();
  await press(page, 'Shift+Tab');
  await expect(page.getByRole('button', {name: 'Before'})).toBeFocused();
  // Also after a menu has opened and closed.
  await top('View').focus();
  await press(page, 'ArrowDown', 'Escape', 'Tab');
  await expect(page.getByRole('navigation', {name: 'ltr'}).getByRole('textbox')).toBeFocused();
});

test('menubar: a text field in it keeps its arrow keys', async ({page}) => {
  await open(page);
  const input = page.getByRole('navigation', {name: 'ltr'}).getByRole('textbox');
  await input.focus();
  await press(page, 'End', 'ArrowLeft');
  await expect(input).toBeFocused();
  expect(await input.evaluate((el: HTMLInputElement) => el.selectionStart)).toBe(1);
});

test('menubar: pointing at an item without a menu does not activate it', async ({page}) => {
  await open(page);
  const {top} = bar(page);
  await top('File').click();
  await top('Help').hover();
  await expect(page.locator('[k="toast"]')).toHaveCount(0);
});

test('navigation menu: arrows move between links, and Tab still works', async ({page, browserName}) => {
  await open(page);
  const nav = page.getByRole('navigation', {name: 'Main'});
  const link = (name: string) => nav.locator('[k="navigation-menu-link"]', {hasText: name});
  await link('Home').focus();
  await press(page, 'ArrowRight');
  await expect(link('Demos')).toBeFocused();
  await press(page, 'Enter');
  await expect(nav.locator(':popover-open')).toHaveCount(1);
  await press(page, 'Escape');
  await expect(link('Demos')).toBeFocused();
  await press(page, 'ArrowRight');
  await expect(link('Home')).toBeFocused();
  // Safari only tabs to links when a setting is on.
  if (browserName === 'webkit') return;
  await press(page, 'Tab');
  await expect(link('Demos')).toBeFocused();
});

test('navigation menu: Down opens a menu, and Left and Right go on to the next link', async ({page}) => {
  await open(page);
  const nav = page.getByRole('navigation', {name: 'Main'});
  const link = (name: string) => nav.locator('[k="navigation-menu-link"]', {hasText: name});
  const chat = nav.locator('[k="item"]', {hasText: 'Chat'});
  await link('Demos').focus();
  await press(page, 'ArrowDown');
  await expect(chat).toBeFocused();
  await press(page, 'ArrowRight');
  await expect(link('Home')).toBeFocused();
  await expect(nav.locator(':popover-open')).toHaveCount(0);
  // Home has no menu, and isn't followed.
  await press(page, 'ArrowDown');
  await expect(link('Home')).toBeFocused();
  expect(new URL(page.url()).hash).toBe('#menubar-keys');
});

for (const dir of ['ltr', 'rtl'])
  test(`tree ${dir}: arrows move between the rows on show, and open and close groups`, async ({page}) => {
    await page.goto('#tree-keys');
    await page.reload();
    const tree = page.locator(`[k="tree"][dir="${dir}"]`);
    const row = (name: string) => tree.locator('[k="tree-label"],[k="tree-leaf"]', {hasText: name});
    const lib = tree.locator('details details');
    const [into, out] = dir === 'ltr' ? ['ArrowRight', 'ArrowLeft'] : ['ArrowLeft', 'ArrowRight'];
    await row('src').focus();
    await press(page, 'ArrowUp', into);
    await expect(row('src')).toBeFocused();
    await press(page, 'ArrowDown', into);
    await expect(row('index')).toBeFocused();
    await press(page, 'ArrowDown', 'ArrowDown');
    // Past the closed group's row, the disabled one and the text field.
    await expect(row('types')).toBeFocused();
    await press(page, 'ArrowUp', into);
    await expect(lib).toHaveAttribute('open');
    await expect(row('lib')).toBeFocused();
    // Its rows can take focus a frame after it opens.
    await expect(row('commands')).toBeVisible();
    await press(page, 'ArrowDown');
    await expect(row('commands')).toBeFocused();
    await press(page, out);
    await expect(row('lib')).toBeFocused();
    await press(page, out, 'ArrowDown');
    // Straight away, while the group is still closing.
    await expect(lib).not.toHaveAttribute('open');
    await expect(row('types')).toBeFocused();
    await press(page, out);
    await expect(row('src')).toBeFocused();
  });

test('tree: a text field in it keeps its arrow keys', async ({page}) => {
  await page.goto('#tree-keys');
  await page.reload();
  const input = page.locator('[k="tree"][dir="ltr"]').getByRole('textbox');
  await input.focus();
  await press(page, 'End', 'ArrowLeft');
  await expect(input).toBeFocused();
  expect(await input.evaluate((el: HTMLInputElement) => el.selectionStart)).toBe(1);
});

test('tree: Left stays inside it', async ({page}) => {
  await page.goto('#tree-keys');
  await page.reload();
  const alone = page.getByRole('button', {name: 'alone'});
  await alone.focus();
  await press(page, 'ArrowLeft');
  await expect(alone).toBeFocused();
});

for (const name of ['Fields', 'Fields and list'])
  test(`dialog: its fields keep their arrow keys (${name})`, async ({page}) => {
    await page.goto('#dialog-fields');
    await page.reload();
    await page.getByRole('button', {name, exact: true}).click();
    const dialog = page.getByRole('dialog', {name, exact: true});
    const notes = dialog.getByLabel('Notes');
    await notes.evaluate((el: HTMLTextAreaElement) => {
      el.focus();
      el.setSelectionRange(0, 0);
    });
    await press(page, 'ArrowDown');
    expect(await notes.evaluate((el: HTMLTextAreaElement) => el.selectionStart)).toBe(2);
    await dialog.getByLabel('Count').focus();
    await press(page, 'ArrowUp');
    await expect(dialog.getByLabel('Count')).toHaveValue('6');
    await dialog.getByLabel('Small').focus();
    await press(page, 'ArrowDown');
    await expect(dialog.getByLabel('Large')).toBeChecked();
    // What Down does to a select differs by platform, so ask whether the browser got the key.
    await page.evaluate(() => addEventListener('keydown', (e) => Object.assign(window, {kept: !e.defaultPrevented})));
    await dialog.getByLabel('Color').focus();
    await press(page, 'ArrowDown');
    expect(await page.evaluate('kept')).toBe(true);
  });

test('list: in a dialog with fields, arrows still move between its items', async ({page}) => {
  await page.goto('#dialog-fields');
  await page.reload();
  await page.getByRole('button', {name: 'Fields and list'}).click();
  await page.locator('[k="list"]').focus();
  await press(page, 'ArrowDown', 'ArrowDown');
  await expect(page.locator('[k="item"]', {hasText: 'Two'})).toBeFocused();
});

test('menu: Down goes from a search field to the items', async ({page}) => {
  await page.goto('#dialog-fields');
  await page.reload();
  await page.getByRole('button', {name: 'Menu'}).click();
  await page.getByLabel('Search').focus();
  await press(page, 'ArrowDown');
  await expect(page.locator('[k="item"]', {hasText: 'Apple'})).toBeFocused();
});
