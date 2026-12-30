import {useImperativeHandle, useLayoutEffect, useRef} from 'preact/hooks';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {SplitHandleProps, SplitOwnProps} from './types';
import './style.css';

export const Split = createSimpleComponent<'div', SplitOwnProps>('split', 'div');

const place = (el: HTMLInputElement) => el.parentElement!.style.setProperty('--k-split', el.value);

const move = (el: HTMLInputElement, value: number | string, done: boolean) => {
  el.value = value as string;
  for (const type of done ? ['input', 'change'] : ['input']) el.dispatchEvent(new Event(type, {bubbles: true}));
};

/* Chromium ignores a whole touch drag if the finger first moves more up or down
 * than across, so a finger is followed here. A mouse is left to the browser. */
const touch = (e: PointerEvent & {currentTarget: HTMLInputElement}) => {
  const el = e.currentTarget;
  if (e.pointerType !== 'touch' || el.disabled) return;
  const {minWidth, direction} = getComputedStyle(el);
  const {left, width} = el.getBoundingClientRect();
  const thumb = parseFloat(minWidth);
  const at = ((e.clientX - left - thumb / 2) / (width - thumb)) * 100;
  move(el, direction === 'rtl' ? 100 - at : at, e.type === 'pointerup');
};

/* The divider is the thumb of a native range laid over the panes, so a mouse,
 * keys, right-to-left and screen readers are the browser's. All that's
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
      onPointerMoveCapture={touch}
      onPointerUpCapture={touch}
      onDblClickCapture={(e) => move(e.currentTarget, e.currentTarget.defaultValue, true)}
      {...(props as object)}
      ref={input}
      k="split-handle"
    />
  );
}
