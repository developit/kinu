import {createSimpleComponent} from '../../lib/create-simple-component';
import type {CodeOwnProps} from './types';
import './style.css';

/** Inline code, or a code block when it's inside a `<pre>`. */
export const Code = /*#__PURE__*/ createSimpleComponent<'code', CodeOwnProps>('code', 'code');
