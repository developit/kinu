import {createSimpleComponent} from '../../lib/create-simple-component';
import {copyOnClick} from '../../lib/copy';
import type {CopyButtonOwnProps} from './types';
import './style.css';

// Copies its `value` attribute, else the textContent of the element matched by
// its `for` selector. `label` / `copiedLabel` are read by CSS attr().
export const CopyButton = createSimpleComponent<'button', CopyButtonOwnProps>(
  'copy-button',
  'button',
  {type: 'button'},
  (el) =>
    copyOnClick(
      el,
      () =>
        el.getAttribute('value') ??
        document.querySelector(el.getAttribute('for')!)?.textContent ??
        '',
    ),
);
