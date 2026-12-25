import type {InputProps} from './types';
import './style.css';

export const Input = (props: InputProps) => {
  const {type} = props;
  return (
    <input
      autoComplete={
        type === 'email' || type === 'tel' ? type : type === 'password' ? 'current-password' : undefined
      }
      {...(props as object)}
      k="input"
    />
  );
};
