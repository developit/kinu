import type {ToggleProps} from './types';
import './style.css';

function toggle(e: MouseEvent) {
  const el = e.currentTarget as HTMLButtonElement;
  const pressed = el.closest('[k="toggle-group"]')?.querySelector('[aria-pressed=true]');
  if (pressed) pressed.ariaPressed = 'false';
  el.ariaPressed = `${el.ariaPressed !== 'true'}`;
}

export const Toggle = (props: ToggleProps) => (
  <button type="button" aria-pressed={!!props.pressed} onClickCapture={toggle} {...(props as object)} k="toggle" />
);
