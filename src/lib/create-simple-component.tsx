import type {JSX} from 'preact';
import type {SimpleComponentProps} from '../types/component-props';

/**
 * Renders `tag` with a `k` attribute for CSS to match, and forwards every other
 * prop. `ref` is an ordinary prop in Preact 11, so it reaches the element too.
 *
 * `install` adds the document listeners a component relies on. It runs on every
 * render, so it has to be cheap to repeat (see `once` in ./commands).
 */
/*#__NO_SIDE_EFFECTS__*/
export function createSimpleComponent<
  T extends keyof HTMLElementTagNameMap & keyof JSX.IntrinsicElements,
  P extends object = Record<string, never>,
>(name: string, tag: T, defaultProps?: Partial<JSX.IntrinsicElements[T]>, install?: () => void) {
  function Wrap(props: SimpleComponentProps<T, P>) {
    install?.();
    const Tag = tag as 'div';
    return <Tag {...(defaultProps as object)} {...(props as object)} k={name} />;
  }

  Wrap.displayName = name;
  return Wrap;
}
