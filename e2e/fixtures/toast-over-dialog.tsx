import {Button, Dialog, toast} from 'kinu';

export function Demo() {
  return (
    <Dialog>
      <Dialog.Trigger>
        <Button>Open</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Button onClick={() => toast.show('Saved', {duration: 1000})}>Save</Button>
      </Dialog.Content>
    </Dialog>
  );
}
