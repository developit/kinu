import {Button, Dialog, DialogClose, DialogContent, DialogTrigger} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
      <Dialog>
        <DialogTrigger>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent aria-labelledby="confirm-title">
          <h3 id="confirm-title" style={{margin: '0 0 1rem 0'}}>Confirm Action</h3>
          <p
            style={{
              margin: '0 0 1rem 0',
              color: 'hsl(var(--k-muted-foreground))',
            }}
          >
            This is a native HTML5 dialog element with minimal styling and
            behavior.
          </p>
          <div
            style={{display: 'flex', gap: '0.5rem', justifyContent: 'flex-end'}}
          >
            <DialogClose>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose>
              <Button>Confirm</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export const code = `<Dialog>
  <DialogTrigger><Button>Open</Button></DialogTrigger>
  <DialogContent>...</DialogContent>
</Dialog>`;

export default {Demo, code};
