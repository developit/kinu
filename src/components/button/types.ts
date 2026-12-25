import type {JSX} from 'preact';
import type {BaseProps, SimpleComponentProps} from '../../types/component-props';

type ButtonElementProps = JSX.IntrinsicElements['button'];
type AnchorElementProps = JSX.IntrinsicElements['a'];

/** The element a {@link ButtonProps | Button} renders — an `<a>` when it has an `href`. */
export type ButtonElement = HTMLButtonElement | HTMLAnchorElement;

/**
 * Visual style variants supported by Button.
 */
export type ButtonVariant =
  | 'destructive'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'link'
  | 'input';

/**
 * Size presets supported by Button.
 */
export type ButtonSize = 'sm' | 'lg' | 'icon';

export interface ButtonOwnProps extends BaseProps {
  /**
   * Visual style variant.
   * @default 'default'
   */
  variant?: ButtonVariant | null;

  /**
   * Size preset for the button. Omit it for the default size.
   */
  size?: ButtonSize | null;

  /**
   * Shows pending styling and blocks pointer clicks. Add disabled to prevent keyboard activation.
   */
  loading?: boolean | null;

  /**
   * When provided, renders the Button as an anchor element.
   */
  href?: string | null;

  /**
   * Target for anchor elements.
   */
  target?: AnchorElementProps['target'] | null;

  /**
   * Relationship between the current page and the linked resource.
   */
  rel?: AnchorElementProps['rel'] | null;


  /**
   * Click handler for the button.
   */
  onClick?: ButtonElementProps['onClick'] | null;

  /**
   * Disables interactions and applies disabled styling.
   */
  disabled?: boolean | null;

  /**
   * Button type attribute.
   */
  type?: ButtonElementProps['type'] | null;
}

export type ButtonProps = SimpleComponentProps<'button' | 'a', ButtonOwnProps>;
