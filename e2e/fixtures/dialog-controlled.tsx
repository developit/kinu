import {Button, Dialog} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog>
      <Button onClick={() => setOpen(true)}>Controlled ({open ? 'open' : 'closed'})</Button>
      <Dialog.Content open={open} onClose={() => setOpen(false)} aria-label="Controlled">
        <Dialog.Close>
          <Button>Close</Button>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog>
  );
}
