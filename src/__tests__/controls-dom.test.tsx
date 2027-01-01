// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from 'vitest';
import {render} from 'preact';
import {Dialog, DialogContent} from '../components/dialog';
import {Item} from '../components/item';
import {Listbox, ListboxInput, ListboxList} from '../components/listbox';
import {Rating} from '../components/rating';
import {TagsInput, TagsInputTag} from '../components/tags-input';

const root = () => document.body.appendChild(document.createElement('div'));
afterEach(() => {
  document.body.innerHTML = '';
});

describe('attribute-driven controls (DOM)', () => {
  it('Rating is a single range input defaulting to 0 of 5', () => {
    const el = root();
    render(<Rating name="r" />, el);
    const input = el.querySelector('input')!;
    expect([input.type, input.min, input.max, input.value]).toEqual(['range', '', '5', '0']);
    render(<Rating name="r" defaultValue={3} disabled size="lg" />, el);
    expect([input.value, input.max, input.disabled, input.getAttribute('size')]).toEqual(['3', '5', true, 'lg']);
  });

  it('TagsInput submits tags natively and removes them from the keyboard', () => {
    const el = root();
    const removed: string[] = [];
    const ui = (disabled: boolean) => (
      <form>
        <TagsInput disabled={disabled}>
          {['a', 'b', 'c'].map((t) => (
            <TagsInputTag key={t} name="tags" value={t} onChange={() => removed.push(t)} />
          ))}
          <input form="" />
        </TagsInput>
      </form>
    );
    render(ui(false), el);
    const form = el.querySelector('form')!;
    const [a, b, c, field] = el.querySelectorAll('input');
    const tags = () => new FormData(form).getAll('tags');
    const key = (t: HTMLElement, key: string, repeat = false) =>
      t.dispatchEvent(new KeyboardEvent('keydown', {key, repeat, bubbles: true, cancelable: true}));

    expect(tags()).toEqual(['a', 'b', 'c']);
    expect(a.getAttribute('aria-label')).toBe('a');

    // Only a fresh Backspace in an empty field moves to the last tag.
    field.focus();
    field.value = 'x';
    key(field, 'Backspace');
    expect(document.activeElement).toBe(field);
    field.value = '';
    key(field, 'Backspace', true);
    expect(document.activeElement).toBe(field);
    key(field, 'Backspace');
    expect(document.activeElement).toBe(c);

    // Arrows move without removing.
    key(c, 'ArrowLeft');
    expect(document.activeElement).toBe(b);
    key(b, 'ArrowRight');
    expect(document.activeElement).toBe(c);
    expect(removed).toEqual([]);
    a.focus();
    key(a, 'ArrowLeft');
    expect(document.activeElement).toBe(a);
    c.focus();

    // Removal moves focus to a neighbour and drops the tag from the form.
    key(c, 'Backspace');
    expect(document.activeElement).toBe(b);
    key(a, 'Delete');
    expect(document.activeElement).toBe(b);
    expect(removed).toEqual(['c', 'a']);
    expect(tags()).toEqual(['b']);

    // The app may drop the tag's element before the key reaches window.
    b.addEventListener('change', () => b.remove());
    key(b, 'Delete');
    expect(removed).toEqual(['c', 'a', 'b']);

    render(ui(true), el);
    expect(tags()).toEqual([]);
  });

  describe('Listbox keyboard', () => {
    const items = ['One', 'Two', 'Three'];
    const list = (onClick: (t: string) => void) => (
      <Listbox>
        <ListboxInput />
        <ListboxList>
          {items.map((t) => <Item key={t} onClick={() => onClick(t)}>{t}</Item>)}
        </ListboxList>
      </Listbox>
    );
    const press = (key: string) =>
      document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}));
    const type = (input: HTMLInputElement, value: string) => {
      input.focus();
      input.value = value;
      input.dispatchEvent(new Event('input', {bubbles: true}));
    };

    it('skips filtered-out items', () => {
      const el = root();
      const onClick = vi.fn();
      render(list(onClick), el);
      const input = el.querySelector('input')!;
      const selected = () => el.querySelector('[selected]')?.textContent;
      input.focus();
      press('ArrowDown');
      expect(selected()).toBe('One');
      // "One" is still [selected], but hidden: Enter runs the first match instead.
      type(input, 't');
      press('Enter');
      expect(onClick.mock.calls).toEqual([['Two']]);
      press('ArrowDown');
      expect(selected()).toBe('Two');
      press('ArrowDown');
      expect(selected()).toBe('Three');
      press('Enter');
      expect(onClick.mock.lastCall).toEqual(['Three']);
    });

    it('works in a Dialog, and runs nothing when nothing matches', () => {
      const el = root();
      const onClick = vi.fn();
      render(<Dialog><DialogContent open>{list(onClick)}</DialogContent></Dialog>, el);
      const input = el.querySelector('input')!;
      type(input, 't');
      press('Enter');
      expect(onClick.mock.calls).toEqual([['Two']]);
      press('ArrowDown');
      press('ArrowDown');
      expect(document.activeElement).toBe(input);
      expect(el.querySelector('[selected]')!.textContent).toBe('Three');
      press('Enter');
      expect(onClick.mock.lastCall).toEqual(['Three']);
      type(input, 'nothing');
      press('Enter');
      expect(onClick).toHaveBeenCalledTimes(2);
    });
  });
});
