import {createSimpleComponent} from '../../lib/create-simple-component';
import type {JSX} from 'preact';
import type {SliderOwnProps} from './types';
import './style.css';

function updateSlider(this: HTMLInputElement) {
  const progress = `${((+this.value - +this.min) / ((+this.max || 100) - +this.min)) * 100}%`;
  this.style.setProperty('--progress', progress);
}

export const Slider = createSimpleComponent<'input', SliderOwnProps>(
  'slider',
  'input',
  {type: 'range'} as Partial<JSX.IntrinsicElements['input']>,
  (el: HTMLInputElement) => {
    el.addEventListener('input', updateSlider);
    updateSlider.call(el);
    return () => el.removeEventListener('input', updateSlider);
  },
);
