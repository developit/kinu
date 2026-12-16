import {Rating} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
      <Rating name="demo-interactive" defaultValue={3} />
      <Rating name="demo-readonly" defaultValue={4} readOnly />
      <Rating name="demo-large" defaultValue={5} size="lg" />
    </div>
  );
}

export const code = `<Rating name="rating" defaultValue={3} />
<Rating name="score" defaultValue={4} readOnly />`;

export default {Demo, code};
