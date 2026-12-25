import {createSimpleComponent} from '../../lib/create-simple-component';
import type {TagsInputOwnProps, TagsInputTagOwnProps} from './types';
// A Tag *is* a Chip (k="chip" on a checkbox), so it takes Chip's styles and
// variants; tags-input/style.css only adapts them.
import '../chip/style.css';
import './style.css';

// A <fieldset> that looks like one field. The app renders its tags and brings
// its own text control (any <input>, usually with `form=""` so Enter doesn't
// submit), so validation, suggestions etc. are whatever that control does.
//
// A Tag is a checked checkbox: focusable, submitted natively, and removed by
// unchecking it, which fires a native `change`. Click and tap do that for
// free; this handler adds the keys, moving focus to a neighbour first:
// - Backspace/← in an empty text control focuses the last Tag. A held-down
//   Backspace stops there instead of running on into the tags.
// - ←/→ move between Tags; Backspace, Delete and Space remove one.
function onKeyDown(e: KeyboardEvent) {
  const t = e.target as HTMLInputElement;
  // Shorthand for the key names: Backspace or ArrowLeft here, Delete,
  // ArrowRight or Space below, then any arrow.
  const back = /ksp|wL/.test(e.key);
  if (t.checked ? back || /ete|wR| /.test(e.key) : back && !t.value && !e.repeat) {
    e.preventDefault();
    const remove = t.checked && !/w/.test(e.key);
    (((back ? t.previousElementSibling : t.nextElementSibling) || (remove && t.nextElementSibling) || t) as HTMLElement).focus();
    if (remove) t.click();
  }
}

// `aria-label` is needed because the visible label is generated content, which
// doesn't name a checkbox.
const Tag = /*#__PURE__*/ createSimpleComponent<'input', TagsInputTagOwnProps>('chip', 'input', {
  type: 'checkbox',
  checked: true,
  get 'aria-label'() {
    return (this as {value?: string}).value;
  },
});

const TagsInputBase = /*#__PURE__*/ createSimpleComponent<'fieldset', TagsInputOwnProps>(
  'tags-input',
  'fieldset',
  {onKeyDown},
);

export const TagsInput = /*#__PURE__*/ Object.assign(TagsInputBase, {Tag});
