import {createSimpleComponent} from '../../lib/create-simple-component';
import type {ToggleOwnProps} from './types';
import './style.css';

export const Toggle = createSimpleComponent<'button', ToggleOwnProps>(
  'toggle',
  'button',
  {
    type: 'button',
    get 'aria-pressed'() {
      return !!this.pressed;
    },
    onClickCapture(e: MouseEvent) {
      const el = e.currentTarget as HTMLButtonElement;
      const pressed = el.closest('[k="toggle-group"]')?.querySelector('[aria-pressed=true]');
      if (pressed) pressed.ariaPressed = 'false';
      el.ariaPressed = `${el.ariaPressed !== 'true'}`;
    },
  },
);
