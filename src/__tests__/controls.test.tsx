// @vitest-environment jsdom
import {render} from 'preact';
import {renderToString} from 'preact-render-to-string';
import {afterEach, expect, it} from 'vitest';
import {Chip} from '../components/chip';
import {Collapsible} from '../components/collapsible';
import {ItemField} from '../components/item';
import {Slider} from '../components/slider';
import {Toggle} from '../components/toggle';
import {ToggleGroup} from '../components/toggle-group';

const root = document.body;
afterEach(() => render(null, root));
const progress = () => root.querySelector('input')!.style.getPropertyValue('--progress');

it('Slider fills to its value within min and max', () => {
  render(<Slider min={10} max={20} value={15} />, root);
  expect(progress()).toBe('50%');
});

it('Slider follows a value set from outside, and one set by dragging', () => {
  render(<Slider value={20} />, root);
  render(<Slider value={80} />, root);
  expect(progress()).toBe('80%');
  const input = root.querySelector('input')!;
  input.value = '30';
  input.dispatchEvent(new Event('input', {bubbles: true}));
  expect(progress()).toBe('30%');
});

it('Slider renders its fill on the server and keeps the caller’s style', () => {
  expect(renderToString(<Slider value={25} style="color:red" />)).toContain('style="--progress:25%;color:red"');
});

it('Collapsible toggles on any command and has no visible summary of its own', () => {
  render(<Collapsible>Body</Collapsible>, root);
  const details = root.querySelector('details')!;
  expect(details.querySelector('summary')!.textContent).toBe('');
  details.dispatchEvent(new Event('command'));
  expect(details.open).toBe(true);
});

it('ItemField runs the caller’s onClick but stops the click there', () => {
  let field = 0;
  let outer = 0;
  render(
    <div onClick={() => outer++}>
      <ItemField onClick={() => field++}>Field</ItemField>
    </div>,
    root,
  );
  root.querySelector('label')!.click();
  expect([field, outer]).toEqual([1, 0]);
});

it('ToggleGroup presses one option at a time and keeps it pressed on a second click', () => {
  render(
    <ToggleGroup>
      {['a', 'b', 'c'].map((x) => (
        <Toggle key={x} pressed={x === 'b'}>
          {x}
        </Toggle>
      ))}
    </ToggleGroup>,
    root,
  );
  const [a, b, c] = root.querySelectorAll('button');
  const pressed = () => [a, b, c].map((el) => el.getAttribute('aria-pressed'));
  expect(pressed()).toEqual(['false', 'true', 'false']);
  c.click();
  expect(pressed()).toEqual(['false', 'false', 'true']);
  c.click();
  expect(pressed()).toEqual(['false', 'false', 'true']);
});

it('Chip is a button only when it does something', () => {
  render(<Chip>Plain</Chip>, root);
  expect(root.innerHTML).toBe('<span k="chip">Plain</span>');
  render(<Chip commandFor="menu">Opens</Chip>, root);
  expect(root.querySelector('button')!.type).toBe('button');
});
