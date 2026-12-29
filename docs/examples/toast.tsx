import {Button, Menubar, Spinner, toast} from 'kinu';

export function Demo() {
  return (
    <Menubar>
      <Button onClick={() => toast.show('Hello from toast!')}>
        Basic Toast
      </Button>
      <Button
        onClick={() =>
          toast.show('Your event has been successfully created!', {
            title: 'Event created',
            icon: '🎉',
            action: <Button>Undo</Button>,
            duration: 5000,
          })
        }
      >
        With Title
      </Button>
      <Button
        onClick={() => {
          const id = toast.show('Saving…', {icon: <Spinner size="sm" />, duration: Infinity});
          setTimeout(() => toast.show('Saved', {id, icon: '✓'}), 2000);
        }}
      >
        Save
      </Button>
    </Menubar>
  );
}

export const code = `<Button onClick={() => toast.show('msg')}>Show Toast</Button>`;

export default {Demo, code};
