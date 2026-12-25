import type {ToggleProps} from './types';
import './style.css';

function toggle(e: MouseEvent) {
  const el = e.currentTarget as HTMLButtonElement;
  el.closest('[k="toggle-group"]')?.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', 'false');
  el.setAttribute('aria-pressed', `${el.getAttribute('aria-pressed') !== 'true'}`);
}

export const Toggle = (props: ToggleProps) => (
  <button type="button" aria-pressed={!!props.pressed} onClickCapture={toggle} {...(props as object)} k="toggle" />
);
