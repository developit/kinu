// @vitest-environment jsdom
import {render} from 'preact';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {ContextMenu, ContextMenuContent} from '../components/context-menu';
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from '../components/dropdown-menu';
import {Item} from '../components/item';
import {Listbox, ListboxInput, ListboxList} from '../components/listbox';

const $ = (id: string) => document.getElementById(id)!;
const key = (name: string) =>
  document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', {key: name, bubbles: true, cancelable: true}));

const Submenu = () => (
  <DropdownMenu id="sub">
    <DropdownMenuTrigger>
      <Item id="share">Share</Item>
    </DropdownMenuTrigger>
    <DropdownMenuContent aria-label="Share">
      <Item id="copy">Copy link</Item>
    </DropdownMenuContent>
  </DropdownMenu>
);

beforeEach(() => {
  render(
    <>
      <DropdownMenu id="menu">
        <DropdownMenuContent aria-label="Actions">
          <Item id="one">One</Item>
          <Item id="two" disabled>Two</Item>
          <Item id="three" style={{display: 'none'}}>Three</Item>
          <Submenu />
          <Item id="last">Last</Item>
        </DropdownMenuContent>
      </DropdownMenu>
      <ContextMenu id="context">
        <ContextMenuContent>
          <DropdownMenu id="nested">
            <DropdownMenuContent>Nested</DropdownMenuContent>
          </DropdownMenu>
        </ContextMenuContent>
      </ContextMenu>
    </>,
    document.body,
  );
});
afterEach(() => render(null, document.body));

describe('submenus', () => {
  it('close every menu around them when an item is picked', () => {
    const closed: string[] = [];
    for (const id of ['menu', 'sub']) {
      Object.assign($(id), {popover: 'auto', hidePopover: () => closed.push(id)});
    }
    $('copy').click();
    expect(closed).toEqual(['menu']);
  });

  it('close alone from their title row', () => {
    const closed: string[] = [];
    for (const id of ['menu', 'sub']) {
      Object.assign($(id), {popover: 'auto', hidePopover: () => closed.push(id)});
    }
    $('sub').querySelector<HTMLElement>('[k="menu-back"]')!.click();
    expect(closed).toEqual(['sub']);
  });
});

describe('arrow keys', () => {
  it('reach a submenu trigger, skipping disabled, hidden and nested items', () => {
    $('one').focus();
    key('ArrowDown');
    expect(document.activeElement!.id).toBe('share');
    key('ArrowDown');
    expect(document.activeElement!.id).toBe('last');
    key('ArrowDown');
    expect(document.activeElement!.id).toBe('last');
    key('ArrowUp');
    expect(document.activeElement!.id).toBe('share');
  });

  it('open a submenu with Right and close it with Left', () => {
    const sub = Object.assign($('sub'), {
      togglePopover: () => {
        sub.setAttribute('open', '');
        sub.focus();
      },
      popover: 'auto',
      hidePopover: vi.fn(),
    });
    $('one').focus();
    key('ArrowRight');
    expect(document.activeElement!.id).toBe('one');
    $('share').focus();
    key('ArrowRight');
    expect(document.activeElement!.id).toBe('copy');
    key('ArrowLeft');
    expect(sub.hidePopover).toHaveBeenCalledOnce();
  });
});

describe('keys from outside the list', () => {
  const setup = () => {
    render(
      <Listbox>
        <ListboxInput id="input" />
        <ListboxList>
          <Item id="gone" selected style={{display: 'none'}}>Gone</Item>
          <Item id="shown">Shown</Item>
        </ListboxList>
      </Listbox>,
      document.body,
    );
    $('gone').setAttribute('selected', '');
    $('input').focus();
  };

  it('do not pick a filtered-out item', () => {
    setup();
    const click = vi.spyOn($('gone'), 'click');
    key('Enter');
    expect(click).not.toHaveBeenCalled();
  });

  it('ignore a target removed earlier in the same event', () => {
    setup();
    const errors: unknown[] = [];
    const onError = (e: ErrorEvent) => {
      errors.push(e.error);
      e.preventDefault();
    };
    addEventListener('error', onError);
    const input = $('input');
    input.addEventListener('keydown', () => input.remove());
    key('ArrowDown');
    removeEventListener('error', onError);
    expect(errors).toEqual([]);
  });
});
