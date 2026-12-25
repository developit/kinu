import type {ToggleProps} from './types';
import './style.css';

function toggle(e: MouseEvent) {
  const el = e.currentTarget as HTMLButtonElement;
  el.closest('[k="toggle-group"]')?.querySelector('[aria-pressed]')?.removeAttribute('aria-pressed');
  if (el.hasAttribute('aria-pressed')) el.removeAttribute('aria-pressed');
  else el.setAttribute('aria-pressed', 'true');
}

export const Toggle = (props: ToggleProps) => (
  <button type="button" aria-pressed={props.pressed} onClickCapture={toggle} {...(props as object)} k="toggle" />
);
