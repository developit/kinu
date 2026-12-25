// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from 'vitest';
import {render} from 'preact';
import {Dialog} from '../components/dialog';
import {Item} from '../components/item';
import {Listbox} from '../components/listbox';
import {Rating} from '../components/rating';
import {Stepper} from '../components/stepper';
import {TagsInput} from '../components/tags-input';

const root = () => document.body.appendChild(document.createElement('div'));
afterEach(() => {
  document.body.innerHTML = '';
});

describe('attribute-driven controls (DOM)', () => {
  it('Stepper.Step forwards state as a plain attribute', () => {
    const el = root();
    render(<Stepper><Stepper.Step state="current">A</Stepper.Step></Stepper>, el);
    expect(el.querySelector('[k="step"]')!.getAttribute('state')).toBe('current');
  });

  it('Rating is a single range input defaulting to 0 of 5', () => {
    const el = root();
    render(<Rating name="r" />, el);
    const input = el.querySelector('input')!;
    expect([input.type, input.min, input.max, input.value]).toEqual(['range', '', '5', '0']);
    render(<Rating name="r" defaultValue={3} max={10} disabled size="lg" />, el);
    expect([input.value, input.max, input.disabled, input.getAttribute('size')]).toEqual(['3', '10', true, 'lg']);
  });

  it('TagsInput submits tags natively and removes them from the keyboard', () => {
    const el = root();
    const removed: string[] = [];
    const ui = (disabled: boolean) => (
      <form>
        <TagsInput disabled={disabled}>
          {['a', 'b', 'c'].map((t) => (
            <TagsInput.Tag key={t} name="tags" value={t} onChange={() => removed.push(t)} />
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
        <Listbox.Input />
        <Listbox.List>
          {items.map((t) => <Item key={t} onClick={() => onClick(t)}>{t}</Item>)}
        </Listbox.List>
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
      // "One" is still [selected], but hidden: Enter must not run it.
      type(input, 't');
      press('Enter');
      expect(onClick).not.toHaveBeenCalled();
      press('ArrowDown');
      expect(selected()).toBe('Two');
      press('ArrowDown');
      expect(selected()).toBe('Three');
      press('Enter');
      expect(onClick.mock.calls).toEqual([['Three']]);
    });

    it('in a Dialog, moves real focus, and Enter in the input runs the first match', () => {
      const el = root();
      const onClick = vi.fn();
      render(<Dialog><Dialog.Content open>{list(onClick)}</Dialog.Content></Dialog>, el);
      const input = el.querySelector('input')!;
      type(input, 't');
      press('Enter');
      expect(onClick.mock.calls).toEqual([['Two']]);
      press('ArrowDown');
      expect(document.activeElement!.textContent).toBe('Two');
      press('ArrowDown');
      expect(document.activeElement!.textContent).toBe('Three');
      type(input, 'nothing');
      press('Enter');
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
