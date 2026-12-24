// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from 'vitest';
import {render} from 'preact';
import {CopyButton} from '../components/copy-button';
import {Hotkey} from '../components/hotkey';
import {Rating} from '../components/rating';
import {Stepper} from '../components/stepper';
import {TagsInput} from '../components/tags-input';

const root = () => document.body.appendChild(document.createElement('div'));
const flush = () => new Promise((r) => setTimeout(r, 0));
afterEach(() => {
  document.body.innerHTML = '';
  vi.unstubAllGlobals();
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
    expect([input.type, input.min, input.max, input.value]).toEqual(['range', '0', '5', '0']);
    render(<Rating name="r" defaultValue={3} max={10} readOnly size="lg" />, el);
    expect([input.value, input.max, input.readOnly, input.getAttribute('size')]).toEqual(['3', '10', true, 'lg']);
  });

  it('CopyButton copies value, or the `for` target, and flags [copied]', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    vi.stubGlobal('navigator', {clipboard: {writeText}});
    const el = root();
    render(
      <>
        <code id="src">from-target</code>
        <CopyButton value="from-value" label="Copy it" />
        <CopyButton for="#src" />
      </>,
      el,
    );
    const [a, b] = el.querySelectorAll('button');
    expect(a.getAttribute('label')).toBe('Copy it');
    a.click();
    b.click();
    await flush();
    expect(writeText.mock.calls).toEqual([['from-value'], ['from-target']]);
    expect(a.hasAttribute('copied')).toBe(true);
  });

  it('Hotkey clicks its button when the canonical chord is pressed', () => {
    const el = root();
    const onClick = vi.fn();
    render(<Hotkey keys="mod+shift+k" onClick={onClick} />, el);
    document.body.dispatchEvent(
      new KeyboardEvent('keydown', {key: 'K', ctrlKey: true, shiftKey: true, bubbles: true}),
    );
    document.body.dispatchEvent(new KeyboardEvent('keydown', {key: 'k', bubbles: true}));
    expect(onClick).toHaveBeenCalledTimes(1);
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

    render(ui(true), el);
    expect(tags()).toEqual([]);
  });




});
