import {ColorInput, Combobox, ComboboxInput, DateInput, FileInput, Input, Select, TimeInput} from 'kinu';

export const Demo = () => (
  <div style="font-family: serif">
    <Input aria-label="Text" />
    <DateInput aria-label="Date" />
    <TimeInput aria-label="Time" />
    <FileInput aria-label="File" />
    <ColorInput aria-label="Color" />
    <Combobox>
      <ComboboxInput aria-label="Combobox" />
    </Combobox>
    <Select aria-label="Select">
      <option>One</option>
    </Select>
  </div>
);
