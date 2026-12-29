import {Button, toast} from 'kinu';

const pending = {id: 'save', duration: Infinity};

export function Demo() {
  return (
    <>
      <Button onClick={() => toast.show('Saving', pending)}>Save</Button>
      <Button onClick={() => toast.show('Saved', {id: 'save', duration: 500})}>Finish</Button>
      <Button onClick={() => toast.hide('save')}>Hide</Button>
    </>
  );
}
