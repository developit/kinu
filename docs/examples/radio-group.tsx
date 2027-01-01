import {Input, Label, Radio, RadioGroup} from 'kinu';
import {useState} from 'preact/hooks';

function Cards() {
  const [branch, setBranch] = useState('new');
  const pick = (value: string) => ({name: 'branch', value, checked: branch === value, onInput: () => setBranch(value)});
  return (
    <RadioGroup cards role="radiogroup" aria-label="Where should the change go?">
      <Label>
        <Radio {...pick('new')} />
        <span>
          New branch <small>Keeps main untouched</small>
        </span>
      </Label>
      <Label>
        <Radio {...pick('current')} />
        <span>
          Current branch <small>Adds one commit</small>
        </span>
      </Label>
      <Label>
        <Radio {...pick('other')} />
        Somewhere else
      </Label>
      <Input aria-label="Branch name" placeholder="Branch name" />
    </RadioGroup>
  );
}

export function Demo() {
  const [radio, setRadio] = useState('option1');
  return (
    <div style={{display: 'grid', gap: '2rem'}}>
      <RadioGroup role="radiogroup" aria-label="Options">
        <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
          <Radio
            id="option1"
            name="options"
            value="option1"
            checked={radio === 'option1'}
            onInput={() => setRadio('option1')}
          />
          <Label htmlFor="option1">Option 1</Label>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
          <Radio
            id="option2"
            name="options"
            value="option2"
            checked={radio === 'option2'}
            onInput={() => setRadio('option2')}
          />
          <Label htmlFor="option2">Option 2</Label>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
          <Radio
            id="option3"
            name="options"
            value="option3"
            checked={radio === 'option3'}
            onInput={() => setRadio('option3')}
          />
          <Label htmlFor="option3">Option 3</Label>
        </div>
      </RadioGroup>
      <Cards />
    </div>
  );
}

export const code = `<RadioGroup>...</RadioGroup>

<RadioGroup cards role="radiogroup" aria-label="Where should the change go?">
  <Label>
    <Radio name="branch" value="new" />
    <span>New branch <small>Keeps main untouched</small></span>
  </Label>
  <Label>
    <Radio name="branch" value="other" />
    Somewhere else
  </Label>
  <Input aria-label="Branch name" />
</RadioGroup>`;

export default {Demo, code};
