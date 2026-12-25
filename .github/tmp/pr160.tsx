import {Button, Chip, Collapsible, Dialog, Slider, Toggle, ToggleGroup} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [value, setValue] = useState(20);
  const [log, setLog] = useState('');
  return (
    <div style="display:grid;gap:12px;width:320px;padding:16px">
      <Slider id="controlled" value={value} />
      <Button id="set" onClick={() => setValue(80)}>Set to 80</Button>
      <Slider id="min" min={10} max={20} value={15} />
      <Slider id="free" defaultValue={20} />
      <Button id="fold" command="--toggle" commandFor="c">Toggle</Button>
      <Collapsible id="c"><p>Body</p></Collapsible>
      <ToggleGroup><Toggle id="a" pressed>A</Toggle><Toggle id="b">B</Toggle></ToggleGroup>
      <Chip id="chip" onClick={() => setLog((l) => `${l}chip `)}>
        Tag<Chip.Button id="x" onClick={() => setLog((l) => `${l}x `)}>×</Chip.Button>
      </Chip>
      <output id="log">{log}</output>
      <Dialog>
        <Dialog.Trigger><Button id="ask">Ask</Button></Dialog.Trigger>
        <Dialog.Content closedby="closerequest" role="alertdialog" aria-label="Sure?">
          <p>Sure?</p>
          <Dialog.Close><Button>Yes</Button></Dialog.Close>
        </Dialog.Content>
      </Dialog>
    </div>
  );
}
