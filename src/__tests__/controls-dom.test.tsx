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

  it('TagsInput is an editable box of checkbox tags that submit natively', () => {
    const el = root();
    const changes: string[] = [];
    render(
      <form onChange={(e) => changes.push((e.target as HTMLElement).textContent!)}>
        <TagsInput>
          {['a', 'b'].map((t) => (
            <TagsInput.Tag key={t} name="tags" value={t} />
          ))}
        </TagsInput>
      </form>,
      el,
    );
    const form = el.querySelector('form')!;
    const box = el.querySelector('[k="tags-input"]') as HTMLElement;
    const [a] = el.querySelectorAll('input');
    expect(box.getAttribute('contenteditable')).toBe('plaintext-only');
    expect(a.type).toBe('checkbox');
    expect(a.getAttribute('aria-label')).toBe('a');
    expect(new FormData(form).getAll('tags')).toEqual(['a', 'b']);

    // Enter commits: `change` sees the typed text, which is then cleared.
    box.append('c');
    const enter = new InputEvent('beforeinput', {inputType: 'insertParagraph', cancelable: true});
    box.dispatchEvent(enter);
    expect(enter.defaultPrevented).toBe(true);
    expect(changes).toEqual(['c']);
    expect(box.textContent).toBe('');

    // Undo is blocked; ordinary typing is not.
    const undo = new InputEvent('beforeinput', {inputType: 'historyUndo', cancelable: true});
    box.dispatchEvent(undo);
    expect(undo.defaultPrevented).toBe(true);
    const type = new InputEvent('beforeinput', {inputType: 'insertText', cancelable: true});
    box.dispatchEvent(type);
    expect(type.defaultPrevented).toBe(false);

    // A tag the editor deleted is simply gone from the form.
    a.remove();
    expect(new FormData(form).getAll('tags')).toEqual(['b']);
  });



});
