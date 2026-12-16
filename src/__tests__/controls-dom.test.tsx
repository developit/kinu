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
    const removed = vi.fn();
    render(
      <form>
        <TagsInput>
          {['a', 'b', 'c'].map((t) => (
            <TagsInput.Tag key={t} name="tags" value={t} onChange={() => removed(t)} />
          ))}
          <TagsInput.Field name="draft" defaultValue="typed" />
        </TagsInput>
      </form>,
      el,
    );
    const form = el.querySelector('form')!;
    const [a, b, c, field] = el.querySelectorAll('input');
    const key = (t: HTMLElement, key: string) =>
      t.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}));

    // Tags submit; the draft field is detached from the form.
    expect(a.readOnly).toBe(true);
    expect(field.form).toBeNull();
    expect(new FormData(form).getAll('tags')).toEqual(['a', 'b', 'c']);
    expect([...new FormData(form).keys()]).toEqual(['tags', 'tags', 'tags']);

    // Backspace in a non-empty field does nothing; once empty it focuses the last tag.
    key(field, 'Backspace');
    expect(document.activeElement).not.toBe(c);
    field.value = '';
    key(field, 'Backspace');
    expect(document.activeElement).toBe(c);

    // Backspace on a tag removes it and focuses the previous one; Delete the next.
    key(c, 'Backspace');
    expect(removed).toHaveBeenLastCalledWith('c');
    expect(document.activeElement).toBe(b);
    key(a, 'Delete');
    expect(removed).toHaveBeenLastCalledWith('a');
    expect(document.activeElement).toBe(b);
    key(b, 'x');
    expect(removed).toHaveBeenCalledTimes(2);
  });

  it('TagsInput.values reads adds and removals from the DOM', () => {
    const el = root();
    const seen: string[][] = [];
    render(
      <TagsInput onChange={(e) => seen.push(TagsInput.values(e))}>
        <TagsInput.Tag name="tags" value="a" />
        <TagsInput.Tag name="tags" value="b" />
        <TagsInput.Field />
      </TagsInput>,
      el,
    );
    const [a, , field] = el.querySelectorAll('input');
    const change = (t: HTMLElement) => t.dispatchEvent(new Event('change', {bubbles: true}));
    field.value = ' c ';
    change(field);
    expect(seen.at(-1)).toEqual(['a', 'b', 'c']);
    expect(field.value).toBe('');
    field.value = 'a';
    change(field);
    expect(seen.at(-1)).toEqual(['a', 'b']); // deduped
    a.dispatchEvent(new KeyboardEvent('keydown', {key: 'Delete', bubbles: true}));
    expect(seen.at(-1)).toEqual(['b']);
  });


});
