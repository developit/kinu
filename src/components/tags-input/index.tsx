import {createSimpleComponent} from '../../lib/create-simple-component';
import type {TagsInputOwnProps} from './types';
// Tags are usually Chips; importing their CSS here keeps a standalone
// TagsInput import styled (and happens to order the bundle better for gzip).
import '../chip/style.css';
import './style.css';

// Composable: TagsInput only *looks* like one field. The app owns the tags —
// it renders them (usually as <Chip>s) and adds/removes on events — so dedupe,
// max, validation and the submitted shape are plain app code, and the library
// ships no state machine.
//
// The field sets `form=""`, which detaches it from any enclosing form: Enter
// no longer submits the form, the draft text is never submitted, and the
// browser still fires a native `change` on Enter (and on blur) — so
// `onChange` is the "commit a tag" event, for free.
const Field = createSimpleComponent<'input', object>('tags-input-field', 'input', {form: ''});

export const TagsInput = Object.assign(
  createSimpleComponent<'div', TagsInputOwnProps>('tags-input', 'div'),
  {Field},
);
