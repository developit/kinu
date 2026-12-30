import {Split, SplitHandle} from 'kinu';
import {useState} from 'preact/hooks';

/* An iframe in its own process that asks for the pointer, and a value the app owns. */
export function Demo() {
  const [value, setValue] = useState('25');
  return (
    <Split style={{width: '40rem', height: '20rem', '--k-split-start': '5rem', '--k-split-end': '5rem'}}>
      <div id="first" />
      <SplitHandle value={value} defaultValue={25} onInput={(e) => setValue(e.currentTarget.value)} />
      <iframe id="second" title="Preview" sandbox="" srcdoc="<p>Preview</p>" style={{border: 0, width: '100%', height: '100%', pointerEvents: 'auto'}} />
    </Split>
  );
}
