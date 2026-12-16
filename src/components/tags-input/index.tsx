import {createSimpleComponent} from '../../lib/create-simple-component';
import type {TagsInputOwnProps, TagsInputTagOwnProps} from './types';
// A Tag *is* a Chip (k="chip" on a readonly input), so it takes Chip's styles
// and variants; tags-input/style.css only adapts them to an <input>.
import '../chip/style.css';
import './style.css';

// Composable and state-free: the app owns the tags and renders them; TagsInput
// only makes them look and act like one field.
//
// Every element here is a native <input>, so forms just work: a Tag is a
// `readonly` input carrying `name`/`value` (submitted, focusable, but not
// editable), and the Field is an input with `form=""` — detached from any
// enclosing form, so Enter never submits and the draft text is never sent,
// while the browser still fires `change` on Enter/blur ("commit a tag").
//
// One shared keydown handler adds the keyboard model:
// - Backspace in the empty Field focuses the last Tag.
// - Backspace/Delete on a Tag moves focus to its neighbour, empties it and
//   fires a native `change` — so a Tag's `onChange` means "remove me".
function onKeyDown(e: KeyboardEvent) {
  const t = e.currentTarget as HTMLInputElement;
  const back = e.key === 'Backspace';
  const prev = t.previousElementSibling as HTMLElement | null;
  if (back && !t.value) prev?.focus();
  else if (t.readOnly && (back || e.key === 'Delete')) {
    ((back && prev) || (t.nextElementSibling as HTMLElement) || prev)?.focus();
    t.value = '';
    t.dispatchEvent(new Event('change', {bubbles: true}));
  }
}

const Tag = createSimpleComponent<'input', TagsInputTagOwnProps>('chip', 'input', {
  readOnly: true,
  onKeyDown,
});

const Field = createSimpleComponent<'input', object>('tags-input-field', 'input', {
  form: '',
  onKeyDown,
});

/**
 * Read the tags from a TagsInput `change` event: every non-empty value in DOM
 * order, trimmed and deduped. Field and Tag `change` events both bubble to the
 * root, and the DOM already holds the answer (a removed Tag has been emptied,
 * a committed draft is still in the Field), so one root handler covers adding
 * and removing. Clears the Field.
 */
function values(e: Event) {
  const tags = new Set<string>();
  for (const input of (e.currentTarget as Element).querySelectorAll('input')) {
    const v = input.value.trim();
    if (v) tags.add(v);
    if (!input.readOnly) input.value = '';
  }
  return [...tags];
}

export const TagsInput = Object.assign(
  createSimpleComponent<'div', TagsInputOwnProps>('tags-input', 'div'),
  {Tag, Field, values},
);
