import {useImperativeHandle, useLayoutEffect, useRef} from 'preact/hooks';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {SplitHandleProps, SplitOwnProps} from './types';
import './style.css';

export const Split = createSimpleComponent<'div', SplitOwnProps>('split', 'div');

const place = (el: HTMLInputElement) => el.parentElement!.style.setProperty('--k-split', el.value);

/* Where a finger landed, until it has moved more across than up or down. */
let start: Touch | null;

/* The divider is the thumb of a native range laid over the panes, so dragging,
 * touch, keys, right-to-left and screen readers are the browser's. All that's
 * left is to tell CSS where the thumb is. */
export function SplitHandle({ref, ...props}: SplitHandleProps) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref as {current: HTMLInputElement}, () => input.current!, []);
  // Read from the element, so a signal passed as `value` works too.
  useLayoutEffect(() => place(input.current!));
  return (
    <input
      type="range"
      step="any"
      aria-label="Resize"
      onInputCapture={(e) => place(e.currentTarget)}
      // Chromium ignores the rest of a drag that starts out vertical, so it only sees it once it isn't.
      onTouchStartCapture={(e) => (start = e.touches[0])}
      onTouchMoveCapture={(e) => {
        const {clientX, clientY} = e.touches[0];
        if (start && (clientX - start.clientX) ** 2 <= (clientY - start.clientY) ** 2) e.preventDefault();
        else start = null;
      }}
      onDblClickCapture={(e) => {
        const el = e.currentTarget;
        el.value = el.defaultValue;
        for (const type of ['input', 'change']) el.dispatchEvent(new Event(type, {bubbles: true}));
      }}
      {...(props as object)}
      ref={input}
      k="split-handle"
    />
  );
}
