import type {SliderProps} from './types';
import './style.css';

const fill = (value: number, min = 0, max = 100) => `${((value - min) / (max - min)) * 100}%`;

function updateFill(e: Event) {
  const {style, value, min, max} = e.currentTarget as HTMLInputElement;
  style.setProperty('--progress', fill(+value, +min, +(max || 100)));
}

/* WebKit has no way to style the filled part of a range, so --progress says
 * where it ends: from the props on render, then from the element as it's dragged. */
export function Slider({style, ...props}: SliderProps) {
  const {min, max, value = props.defaultValue} = props;
  const progress = value == null ? '50%' : fill(+value, min, max);
  return (
    <input
      type="range"
      onInputCapture={updateFill}
      {...(props as object)}
      k="slider"
      style={typeof style === 'string' ? `--progress:${progress};${style}` : {'--progress': progress, ...(style as object)}}
    />
  );
}
