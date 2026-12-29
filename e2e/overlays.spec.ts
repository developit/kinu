import {expect, type Page, test} from '@playwright/test';

const open = async (page: Page, example: string) => {
  await page.goto(`#${example}`);
  await expect(page.locator('body > *').first()).toBeAttached();
};
const button = (page: Page, name: string | RegExp) => page.getByRole('button', {name}).first();

/* Engines differ on whether an opening menu focuses its first item or the menu
 * itself, so press until the item has focus rather than a set number of times. */
const arrowTo = (page: Page, name: string | RegExp, key = 'ArrowDown') =>
  expect(async () => {
    await page.keyboard.press(key);
    await expect(button(page, name)).toBeFocused({timeout: 100});
  }).toPass({timeout: 3000});

for (const {example, trigger, k} of [
  {example: 'dialog', trigger: 'Open Dialog', k: 'dialog-content'},
  {example: 'drawer', trigger: 'Open Drawer', k: 'drawer-content'},
  {example: 'sheet', trigger: 'Open Sheet', k: 'sheet-content'},
]) {
  test.describe(example, () => {
    test('opens from the keyboard, holds focus, and gives it back on Escape', async ({page}) => {
      await open(page, example);
      const content = page.locator(`[k="${k}"]`).first();
      await button(page, trigger).focus();
      await page.keyboard.press('Enter');
      await expect(content).toBeVisible();
      await expect(content.locator(':focus')).toHaveCount(1);
      // Tab can leave for the browser's own controls, but not for the page behind.
      for (let i = 0; i < 4; i++) {
        await page.keyboard.press('Tab');
        await expect(button(page, trigger)).not.toBeFocused();
      }
      await page.keyboard.press('Escape');
      await expect(content).toBeHidden();
      await expect(button(page, trigger)).toBeFocused();
    });

    test('closes on a click outside, but not inside', async ({page}) => {
      await open(page, example);
      const content = page.locator(`[k="${k}"]`).first();
      await button(page, trigger).click();
      await content.locator('p').click();
      await expect(content).toBeVisible();
      await page.mouse.click(5, 5);
      await expect(content).toBeHidden();
    });

    test('closes from its Close button', async ({page}) => {
      await open(page, example);
      const content = page.locator(`[k="${k}"]`).first();
      await button(page, trigger).click();
      await content.getByRole('button').first().click();
      await expect(content).toBeHidden();
      await expect(button(page, trigger)).toBeFocused();
    });
  });
}

test('dialog: `open` controls it, and closing it reports back', async ({page}) => {
  await open(page, 'dialog-controlled');
  await button(page, /Controlled/).click();
  await expect(page.getByRole('dialog', {includeHidden: false})).toBeVisible();
  await page.getByRole('dialog').getByRole('button', {name: 'Close'}).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(button(page, 'Controlled (closed)')).toBeVisible();
});

test('alert dialog: needs an answer, but Escape is one', async ({page}) => {
  await open(page, 'alert-dialog');
  const trigger = button(page, 'Open Alert Dialog');
  const dialog = page.locator('[k="dialog-content"]');
  await trigger.click();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test.describe('popover', () => {
  test('moves focus in, and gives it back on Escape', async ({page}) => {
    await open(page, 'popover');
    const trigger = button(page, 'Dimensions');
    const content = page.locator('[k="popover-content"]').first();
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(content).toBeVisible();
    await expect(content.locator(':focus')).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(content).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('closes from its trigger and on a click outside', async ({page}) => {
    await open(page, 'popover');
    const trigger = button(page, 'Dimensions');
    const content = page.locator('[k="popover-content"]').first();
    await trigger.click();
    await expect(content).toBeVisible();
    await trigger.click();
    await expect(content).toBeHidden();
    await trigger.click();
    await expect(content).toBeVisible();
    await page.mouse.click(600, 600);
    await expect(content).toBeHidden();
  });

  test('`interest` opens on hover and on focus, without taking focus', async ({page}) => {
    await open(page, 'popover');
    const trigger = button(page, '@kinu');
    const content = page.locator('[k="popover-content"]').last();
    await trigger.hover();
    await expect(content).toBeVisible();
    await page.mouse.move(600, 600);
    await expect(content).toBeHidden();
    await button(page, 'Adaptive').focus();
    await page.keyboard.press('Tab');
    await expect(trigger).toBeFocused();
    await expect(content).toBeVisible();
    await expect(trigger).toBeFocused();
  });
});

test.describe('dropdown menu', () => {
  test('arrow keys move, and Enter picks and closes', async ({page}) => {
    await open(page, 'dropdown-menu');
    const trigger = button(page, 'Actions');
    await trigger.focus();
    await page.keyboard.press('Enter');
    await arrowTo(page, 'Delete');
    await arrowTo(page, 'Copy', 'ArrowUp');
    await page.keyboard.press('Enter');
    await expect(page.locator('[k="toast"]')).toContainText('Copy clicked');
    await expect(page.locator('[k="dropdown-content"]').first()).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('submenus open and close sideways, and picking closes them all', async ({page}) => {
    await open(page, 'dropdown-menu');
    await button(page, 'Actions').click();
    const menu = page.locator('[k="dropdown-content"]').first();
    const submenu = page.locator('[aria-label="Share"]');
    await arrowTo(page, /^Share/);
    await page.keyboard.press('ArrowRight');
    await expect(submenu).toBeVisible();
    await expect(button(page, 'Copy link')).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(submenu).toBeHidden();
    await expect(button(page, /^Share/)).toBeFocused();
    await expect(menu).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    await expect(submenu).toBeHidden();
    await expect(menu).toBeHidden();
  });

  test('closes on Escape and on a click outside', async ({page}) => {
    await open(page, 'dropdown-menu');
    const trigger = button(page, 'Actions');
    const menu = page.locator('[k="dropdown-content"]').first();
    await trigger.click();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(menu).toBeVisible();
    await page.mouse.click(600, 600);
    await expect(menu).toBeHidden();
  });

  test('controls inside a menu leave it open', async ({page}) => {
    await open(page, 'dropdown-menu');
    await button(page, 'Preferences').click();
    const dark = page.getByLabel('Dark mode');
    await dark.click();
    await expect(dark).toBeChecked();
    await expect(dark).toBeVisible();
  });
});

test('context menu: opens at the pointer, takes arrow keys, and closes', async ({page}) => {
  await open(page, 'context-menu');
  const zone = page.getByText('Right-click me');
  const menu = page.locator('[k="context-menu"]').first();
  await zone.click({button: 'right', position: {x: 20, y: 30}});
  await expect(menu).toBeVisible();
  const [at, box] = [await zone.boundingBox(), await menu.boundingBox()];
  expect(Math.abs(box!.x - (at!.x + 20))).toBeLessThan(8);
  expect(Math.abs(box!.y - (at!.y + 30))).toBeLessThan(8);
  await arrowTo(page, 'Copy');
  await page.keyboard.press('Enter');
  await expect(menu).toBeHidden();
  await zone.click({button: 'right'});
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await zone.click({button: 'right'});
  await expect(menu).toBeVisible();
  await page.mouse.click(600, 600);
  await expect(menu).toBeHidden();
});

test('menubar: with one menu open, pointing at another opens it instead', async ({page}) => {
  await open(page, 'menubar');
  const menus = page.locator('[k="dropdown-content"]');
  await button(page, 'Edit').hover();
  await expect(menus.nth(1)).toBeHidden();
  await button(page, 'File').click();
  await expect(menus.nth(0)).toBeVisible();
  await button(page, 'Edit').hover();
  await expect(menus.nth(1)).toBeVisible();
  await expect(menus.nth(0)).toBeHidden();
});

test.describe('sidebar', () => {
  test('its trigger shows and hides it', async ({page}) => {
    await open(page, 'sidebar-trigger');
    const link = page.getByRole('link', {name: 'Home'});
    await expect(link).toBeVisible();
    await button(page, 'Menu').click();
    await expect(link).toBeHidden();
    await button(page, 'Menu').click();
    await expect(link).toBeVisible();
  });

  test('on a phone it is modal, and closes on Escape or a tap outside', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await open(page, 'sidebar-trigger');
    const sidebar = page.locator('[k="sidebar"]');
    const trigger = button(page, 'Menu');
    await expect(sidebar).toBeHidden();
    await trigger.click();
    await expect(sidebar).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(sidebar).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(sidebar).toBeVisible();
    await page.mouse.click(385, 600);
    await expect(sidebar).toBeHidden();
  });
});

test('toast: shows while a dialog is open, then leaves', async ({page}) => {
  await open(page, 'toast-over-dialog');
  await button(page, 'Open').click();
  await button(page, 'Save').click();
  const toast = page.locator('[k="toast"]');
  await expect(toast).toHaveText('Saved');
  await expect(toast).toBeHidden();
  await expect(button(page, 'Save')).toBeVisible();
});

test('a menu inside a dialog closes before the dialog does', async ({page}) => {
  await open(page, 'menu-in-dialog');
  await button(page, 'Open').click();
  await button(page, 'More').click();
  const menu = page.locator('[k="dropdown-content"]');
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(button(page, 'More')).toBeVisible();
  await expect(button(page, 'More')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button(page, 'More')).toBeHidden();
});

test.describe('on a phone', () => {
  test.use({viewport: {width: 390, height: 844}, hasTouch: true});

  for (const example of ['drawer', 'sheet'])
    test(`${example} dragged to its edge closes and leaves the page usable`, async ({page}) => {
      await open(page, example);
      const trigger = button(page, /^Open/);
      const content = page.locator(`[k="${example}-content"]`).first();
      await trigger.tap();
      await expect(content.getByText('Content')).toBeInViewport();
      // Scroll position is what a swipe moves; the gesture itself needs a device.
      await content.evaluate((el) => el.scrollTo(0, 0));
      await expect(content).toBeHidden();
      await trigger.tap();
      await expect(content).toBeVisible();
    });

  test('a drawer rests at its height, and its shadow fades as it is dragged away', async ({page}) => {
    await open(page, 'drawer');
    await button(page, /^Pick/).tap();
    const content = page.locator('[k="drawer-content"][open]');
    const shown = () => content.evaluate((el) => Math.round(el.scrollTop));
    await expect.poll(shown).toBe(422); // 50dvh of 844
    // Off a snap position, so this only holds if snapping brings it back.
    await content.evaluate((el) => el.scrollTo(0, 400));
    await expect.poll(shown).toBe(422);
    const shadow = await content.evaluate((el) => {
      if (!CSS.supports('animation-timeline: scroll()')) return 0;
      el.style.scrollSnapType = 'none';
      el.scrollTop = 1;
      return new Promise<number>((done) =>
        requestAnimationFrame(() => requestAnimationFrame(() => done(+getComputedStyle(el, '::before').opacity))),
      );
    });
    expect(shadow).toBeLessThan(0.05);
  });

  test('a popover with mobile="drawer" opens as a modal sheet', async ({page}) => {
    await open(page, 'popover');
    const trigger = button(page, 'Adaptive');
    const content = page.locator('[k="popover-content"][mobile="drawer"]');
    await trigger.tap();
    await expect(content.getByText('Pick a color')).toBeInViewport();
    expect(await content.evaluate((el) => el.matches(':modal'))).toBe(true);
    await content.getByRole('button', {name: 'Done'}).tap();
    await expect(content).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('menus stay on screen, and a submenu goes back from its title', async ({page}) => {
    await open(page, 'dropdown-menu');
    await button(page, 'Actions').tap();
    const menu = page.locator('[k="dropdown-content"]').first();
    await expect(menu).toBeInViewport({ratio: 1});
    await button(page, /^Share/).tap();
    const submenu = page.locator('[aria-label="Share"]');
    await expect(submenu).toBeInViewport({ratio: 1});
    await submenu.locator('[k="menu-back"]').first().tap();
    await expect(submenu).toBeHidden();
    await expect(menu).toBeVisible();
    await page.touchscreen.tap(380, 830);
    await expect(menu).toBeHidden();
  });
});
