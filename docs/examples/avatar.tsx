import {Avatar, AvatarGroup} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
      <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
        <Avatar src="https://github.com/developit.png" alt="Profile" />
        <Avatar>JD</Avatar>
        <Avatar size="sm">SM</Avatar>
        <Avatar size="lg">LG</Avatar>
      </div>
      <AvatarGroup>
        <Avatar src="https://github.com/developit.png" alt="JM" />
        <Avatar>JD</Avatar>
        <Avatar>AS</Avatar>
        <Avatar>+3</Avatar>
      </AvatarGroup>
    </div>
  );
}

export const code = `<AvatarGroup>\n  <Avatar src="..." />\n  <Avatar>JD</Avatar>\n  <Avatar>+3</Avatar>\n</AvatarGroup>`;

export default {Demo, code};
