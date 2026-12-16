import {createSimpleComponent} from '../../lib/create-simple-component';
import type {AvatarGroupOwnProps, AvatarProps} from './types';
import './style.css';

function AvatarBase({children, alt, ...props}: AvatarProps) {
  const fallback = children ?? alt ?? '';
  // Preact 11 types <img> as a union keyed on `alt`/`role`; `AvatarProps`
  // flattens it via `Omit`, widening `role` past what TS will accept here.
  return <img k="avatar" alt={String(fallback)} {...(props as Omit<typeof props, 'role'>)} />;
}

const AvatarGroup = createSimpleComponent<'div', AvatarGroupOwnProps>(
  'avatar-group',
  'div',
);

type AvatarComponent = typeof AvatarBase & {Group: typeof AvatarGroup};

export const Avatar = AvatarBase as AvatarComponent;
Avatar.Group = AvatarGroup;
