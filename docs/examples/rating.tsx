import {Rating} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
      <Rating name="demo-interactive" aria-label="Rating" defaultValue={3} />
      <Rating aria-label="Average rating" step="any" defaultValue={4.3} disabled />
      <Rating name="demo-large" aria-label="Rating" defaultValue={5} size="lg" />
    </div>
  );
}

export const code = `<Rating name="rating" aria-label="Rating" defaultValue={3} />
<Rating aria-label="Average rating" step="any" defaultValue={4.3} disabled />`;

export default {Demo, code};
