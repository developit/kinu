import {Chip} from 'kinu';

export function Demo() {
  return (
    <>
      <Chip>plain</Chip>
      <Chip onClick={() => {}}>onClick</Chip>
      <Chip commandFor="target">commandFor</Chip>
      <Chip commandfor="target">commandfor</Chip>
    </>
  );
}
