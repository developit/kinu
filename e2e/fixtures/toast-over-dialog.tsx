import {Button, Dialog, DialogContent, DialogTrigger, toast} from 'kinu';

export function Demo() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent>
        <Button onClick={() => toast.show('Saved', {duration: 1000})}>Save</Button>
      </DialogContent>
    </Dialog>
  );
}
