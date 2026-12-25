import type {ButtonProps} from './types';
import './style.css';

export const Button = (props: ButtonProps) => {
  const Tag = (props.href ? 'a' : 'button') as 'button';
  return <Tag type={props.href ? undefined : 'button'} {...(props as object)} k="button" />;
};
