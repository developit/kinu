import type {CollapsibleProps} from './types';
import './style.css';

function toggle(e: Event) {
  const el = e.currentTarget as HTMLDetailsElement;
  el.open = !el.open;
}

/* The empty summary, hidden in CSS, replaces the browser's default "Details"
 * one. `oncommand` is lowercase so Preact listens for it in every browser. */
export const Collapsible = ({children, ...props}: CollapsibleProps) => (
  <details {...{oncommand: toggle}} {...props} k="collapsible">
    <summary />
    {children}
  </details>
);
