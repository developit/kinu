import {AlertDialog, AlertDialogContent, Button, DialogClose, DialogTrigger} from 'kinu';

export function Demo() {
  return (
    <AlertDialog>
      <DialogTrigger>
        <Button variant="outline">Open Alert Dialog</Button>
      </DialogTrigger>
      <AlertDialogContent role="alertdialog" aria-labelledby="alert-title">
        <p id="alert-title" style={{margin: '0 0 1rem 0'}}>Are you sure?</p>
        <div
          style={{display: 'flex', gap: '0.5rem', justifyContent: 'flex-end'}}
        >
          <DialogClose>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose>
            <Button>Ok</Button>
          </DialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export const code = `<AlertDialog>...</AlertDialog>`;

export default {Demo, code};
