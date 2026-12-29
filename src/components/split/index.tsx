import {useImperativeHandle, useLayoutEffect, useRef} from 'preact/hooks';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {SplitHandleProps, SplitOwnProps} from './types';
import './style.css';

export const Split = createSimpleComponent<'div', SplitOwnProps>('split', 'div');

const place = (el: HTMLInputElement) => el.parentElement!.style.setProperty('--k-split', el.value);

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
