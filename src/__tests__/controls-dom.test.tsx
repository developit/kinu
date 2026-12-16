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

  it('TagsInput seeds, adds, dedupes, removes, and mirrors to the form field', () => {
    const el = root();
    const changes = vi.fn();
    el.addEventListener('change', changes);
    render(<TagsInput name="tags" value={['a', 'b']} />, el);
    const [field, hidden] = el.querySelectorAll('input');
    const chips = () => [...el.querySelectorAll('[k="chip"]')].map((c) => c.firstChild!.textContent);
    const key = (key: string) =>
      field.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}));

    expect(chips()).toEqual(['a', 'b']);
    expect(changes).not.toHaveBeenCalled(); // no spurious event on mount

    field.value = 'c';
    key('Enter');
    field.value = 'a';
    key('Enter'); // duplicate: ignored
    expect(chips()).toEqual(['a', 'b', 'c']);
    expect(hidden.value).toBe('a,b,c');

    (el.querySelector('[k="chip-button"][data-i="0"]') as HTMLElement).click();
    key('Backspace');
    expect(chips()).toEqual(['b']);
    expect(hidden.value).toBe('b');
    expect(changes).toHaveBeenCalledTimes(3);
  });
});
