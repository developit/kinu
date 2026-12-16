import type {ComponentChildren} from 'preact';
import type {SimpleComponentProps} from '../../types/component-props';

export interface ViewStackOwnProps {
  /** Allowed initial direction of native touch panning. Defaults to 'back' in CSS. */
  swipe?: 'back' | 'both';
  /** Direct ViewStack.View children, in drill-down order. */
  children?: ComponentChildren;
}
export type ViewStackProps = SimpleComponentProps<'div', ViewStackOwnProps>;

export interface ViewStackViewOwnProps {
  /**
   * Render this view's content immediately instead of on its first visit.
   * The deepest open view is also the stack's initial scroll position (in
   * browsers with `scroll-initial-target`). The first view is always rendered.
   */
  open?: boolean;
  /** Rendered on the view's first visit, then retained. A function child also defers creating the content. */
  children?: ComponentChildren | (() => ComponentChildren);
}
export type ViewStackViewProps = SimpleComponentProps<'div', ViewStackViewOwnProps>;
