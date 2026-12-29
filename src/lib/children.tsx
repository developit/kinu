import {cloneElement, isValidElement, type ComponentChildren} from 'preact';

export function applyPropsToChildren(
  children: ComponentChildren,
  props: object,
): ComponentChildren {
  if (Array.isArray(children)) return children.map((child) => applyPropsToChildren(child, props));
  return isValidElement(children) ? cloneElement(children, props) : children;
}
