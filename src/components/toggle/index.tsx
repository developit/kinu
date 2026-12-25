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
      el.closest('[k="toggle-group"]')
        ?.querySelector('[aria-pressed=true]')
        ?.setAttribute('aria-pressed', 'false');
      el.setAttribute('aria-pressed', `${el.getAttribute('aria-pressed') !== 'true'}`);
    },
  },
);
