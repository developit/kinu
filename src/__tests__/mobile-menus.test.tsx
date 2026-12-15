// @vitest-environment jsdom
import {render} from 'preact';
import {afterEach, expect, it, vi} from 'vitest';
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from '../components/dropdown-menu';
import {ContextMenu, ContextMenuContent} from '../components/context-menu';
import {Item} from '../components/item';

afterEach(() => {
  render(null, document.body);
  vi.unstubAllGlobals();
});

it.each(['context', 'dropdown'])('returns one level or selects an action in a %s menu', kind => {
  vi.stubGlobal('matchMedia', () => ({matches: true}));
  const Root = kind === 'context' ? ContextMenu : DropdownMenu;
  const Content = kind === 'context' ? ContextMenuContent : DropdownMenuContent;
  render(
    <Root>
      <Content open>
        <DropdownMenu>
          <DropdownMenuTrigger><Item>Share</Item></DropdownMenuTrigger>
          <DropdownMenuContent aria-label="Share">
            <Item>Copy link</Item>
          </DropdownMenuContent>
        </DropdownMenu>
      </Content>
    </Root>,
    document.body,
  );
  const [parent, child] = Array.from(document.querySelectorAll('dialog'));
  child.showModal = () => { child.open = true; };
  child.close = () => { child.open = false; };
  parent.close = () => { parent.open = false; };
  const [trigger, back, action] = Array.from(document.querySelectorAll('button'));
  trigger.click();
  expect(child.open && parent.open).toBe(true);
  expect(back.textContent).toBe('Share');
  back.click();
  expect(child.open).toBe(false);
  expect(parent.open).toBe(true);
  trigger.click();
  action.click();
  expect(child.open || parent.open).toBe(false);
});

it('keeps a wider submenu aligned to the right edge of its parent', () => {
  vi.stubGlobal('matchMedia', () => ({matches: true}));
  vi.stubGlobal('innerWidth', 390);
  render(
    <DropdownMenu>
      <DropdownMenuContent open>
        <DropdownMenu>
          <DropdownMenuTrigger><Item>Share</Item></DropdownMenuTrigger>
          <DropdownMenuContent aria-label="Share">
            <Item>Copy link</Item>
          </DropdownMenuContent>
        </DropdownMenu>
      </DropdownMenuContent>
    </DropdownMenu>,
    document.body,
  );
  const [parent, child] = Array.from(document.querySelectorAll('dialog'));
  const trigger = document.querySelector('button')!;
  parent.getBoundingClientRect = () => new DOMRect(180, 200, 192, 220);
  trigger.getBoundingClientRect = () => new DOMRect(186, 330, 180, 44);
  child.showModal = () => { child.open = true; };
  child.close = () => { child.open = false; };
  trigger.click();
  expect(child.style.getPropertyValue('--menu-x')).toBe('372px');
  expect(child.style.getPropertyValue('--menu-y')).toBe('352px');
  expect(child.style.getPropertyValue('--menu-align')).toBe('-100%');
});
