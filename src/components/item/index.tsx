import type {ItemFieldProps, ItemProps} from './types';
import './style.css';

const ItemBase = (props: ItemProps) => {
  const Tag = (props.href ? 'a' : 'button') as 'button';
  return (
    <Tag
      type={props.href ? undefined : 'button'}
      tabIndex={-1}
      aria-current={props.selected}
      {...(props as object)}
      k="item"
    />
  );
};

/* The surrounding menu closes on any click that reaches the document, because
 * its dialog has command="close". Native label→control activation runs on the
 * same click and is unaffected. */
const ItemField = (props: ItemFieldProps) => (
  // biome-ignore lint/a11y/noLabelWithoutControl: the control is one of its children
  <label
    tabIndex={-1}
    {...props}
    k="item"
    onClick={(e) => {
      e.stopPropagation();
      props.onClick?.(e);
    }}
  />
);

type ItemComponent = typeof ItemBase & {Field: typeof ItemField};

export const Item = ItemBase as ItemComponent;
Item.Field = ItemField;
