import type {JSX} from 'preact';
import type {BaseProps, SimpleComponentProps} from '../../types/component-props';

/** The element an {@link ItemProps | Item} renders — an `<a>` when it has an `href`. */
export type ItemElement = HTMLButtonElement | HTMLAnchorElement;

export interface ItemOwnProps extends BaseProps {
  /**
   * When provided, renders the item as an anchor element.
   */
  href?: string;

  /**
   * Marks the item as selected for styling.
   */
  selected?: boolean;

  /**
   * Optional shortcut hint rendered on the trailing edge.
   */
  shortcut?: string;

  /**
   * Applies destructive styling to the item.
   */
  destructive?: boolean;
}

export type ItemProps = SimpleComponentProps<'button' | 'a', ItemOwnProps>;

export interface ItemFieldOwnProps extends BaseProps {
  /**
   * Marks the row as selected for styling.
   */
  selected?: boolean;
}

export type ItemFieldProps = ItemFieldOwnProps &
  Omit<JSX.IntrinsicElements['label'], keyof ItemFieldOwnProps>;
