import {createSimpleComponent} from '../../lib/create-simple-component';
import {copyOnClick} from '../../lib/copy';
import type {CodeOwnProps, CodeCopyOwnProps} from './types';
import './style.css';

// Pure-CSS chrome over <pre>/<code>. No highlighter in core — the seam is the
// `[language]` attribute (a plugin can target it) and/or pre-highlighted markup
// passed as children.
const CodeBase = createSimpleComponent<'pre' | 'code', CodeOwnProps>(
  'code',
  (props) => (props.inline ? 'code' : 'pre'),
);

// A corner copy button that copies the enclosing code block. Its label renders
// via CSS ::after, so it contributes no text to the block's textContent.
const CodeCopy = createSimpleComponent<'button', CodeCopyOwnProps>(
  'code-copy',
  'button',
  {type: 'button'},
  (el) =>
    copyOnClick(el, () =>
      (el.closest('[k="code"]')?.textContent ?? '').trim(),
    ),
);

export const Code = Object.assign(CodeBase, {Copy: CodeCopy});
