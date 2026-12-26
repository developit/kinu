import {Button, Dialog, DialogClose, DialogContent} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog>
      <Button onClick={() => setOpen(true)}>Controlled ({open ? 'open' : 'closed'})</Button>
      <DialogContent open={open} onClose={() => setOpen(false)} aria-label="Controlled">
        <DialogClose>
          <Button>Close</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
