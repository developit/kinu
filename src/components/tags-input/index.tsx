import {createSimpleComponent} from '../../lib/create-simple-component';
import type {TagsInputOwnProps, TagsInputTagOwnProps} from './types';
// A Tag *is* a Chip (k="chip" on a checkbox), so it takes Chip's styles and
// variants; tags-input/style.css only adapts them.
import '../chip/style.css';
import './style.css';

// The box is a `contenteditable="plaintext-only"` element and the tags are
// checked checkboxes inside it, which the editor treats as atoms. So the
// browser does the hard parts: typing, caret movement over and between tags,
// Backspace/Delete removing a tag (or a selection of them), and native form
// submission of every tag still in the box (`formData.getAll(name)`). Each
// edit fires a native, bubbling `input`.
//
// This handler only adds the commit: Enter fires `change` on the box, with
// the typed text as its `textContent`, then clears the text. Undo/redo are
// blocked, since they would resurrect tags the app has already dropped.
function onBeforeInput(e: InputEvent) {
  const box = e.currentTarget as HTMLElement;
  const type = e.inputType;
  if (/^(insertP|insertL|hist)/.test(type)) {
    e.preventDefault();
    if (type[0] === 'i') {
      box.dispatchEvent(new Event('change', {bubbles: true}));
      for (const n of [...box.childNodes]) if (n.nodeType === 3) n.remove();
      // After the app renders the new tag, put the caret back at the end.
      setTimeout(() => getSelection()?.collapse(box, box.childNodes.length));
    }
  }
}

const Tag = createSimpleComponent<'input', TagsInputTagOwnProps>('chip', 'input', {
  type: 'checkbox',
  checked: true,
  tabIndex: -1,
  get 'aria-label'() {
    return (this as {value?: string}).value;
  },
});

export const TagsInput = Object.assign(
  createSimpleComponent<'div', TagsInputOwnProps>('tags-input', 'div', {
    contentEditable: 'plaintext-only',
    role: 'textbox',
    onBeforeInput,
  }),
  {Tag},
);
