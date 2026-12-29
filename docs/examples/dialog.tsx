import {Button, Dialog} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
      <Dialog>
        <Dialog.Trigger>
          <Button variant="outline">Open Dialog</Button>
        </Dialog.Trigger>
        <Dialog.Content aria-labelledby="confirm-title">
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
            <Dialog.Close>
              <Button variant="outline">Cancel</Button>
            </Dialog.Close>
            <Dialog.Close>
              <Button>Confirm</Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog>
    </div>
  );
}

export const code = `<Dialog>
  <Dialog.Trigger><Button>Open</Button></Dialog.Trigger>
  <Dialog.Content>...</Dialog.Content>
</Dialog>`;

export default {Demo, code};
