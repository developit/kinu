// @vitest-environment jsdom
import {render} from 'preact';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {ContextMenu, ContextMenuContent} from '../components/context-menu';
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from '../components/dropdown-menu';
import {Item} from '../components/item';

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
  it('close the outermost menu when an item is picked', () => {
    expect($('menu').getAttribute('commandfor')).toBe('menu');
    expect($('sub').getAttribute('commandfor')).toBe('menu');
    expect($('nested').getAttribute('commandfor')).toBe('context');
  });

  it('get a title row that closes only themselves', () => {
    const back = document.querySelectorAll('[k="menu-back"]');
    expect(back.length).toBe(1);
    expect(back[0].textContent).toBe('Share');
    expect(back[0].getAttribute('commandfor')).toBe('sub');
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
});
