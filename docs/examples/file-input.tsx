import {FileInput} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'grid', gap: '2rem'}}>
      <FileInput aria-label="Attachment" />
      <FileInput dropzone multiple accept="image/*" aria-label="Photos" />
    </div>
  );
}

export const code = `<FileInput aria-label="Attachment" />

<FileInput dropzone multiple accept="image/*" aria-label="Photos" />`;

export default {Demo, code};
