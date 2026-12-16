import {describe, expect, it} from 'vitest';
import renderToString from 'preact-render-to-string';
import {Command} from '../components/command';
import {CopyButton} from '../components/copy-button';
import {Dialog} from '../components/dialog';
import {Form} from '../components/form';
import {Hotkey} from '../components/hotkey';
import {Item} from '../components/item';
import {NumberField} from '../components/number-field';
import {PasswordInput} from '../components/password-input';
import {Rating} from '../components/rating';
import {TagsInput} from '../components/tags-input';

describe('form controls ssr', () => {
  it('renders Rating without a DOM', () => {
    expect(() =>
      renderToString(<Rating name="score" defaultValue={3} />),
    ).not.toThrow();
  });

  it('renders a read-only Rating', () => {
    expect(() =>
      renderToString(
        <Rating name="avg" defaultValue={4} max={5} readOnly size="sm" />,
      ),
    ).not.toThrow();
  });

  it('renders NumberField without a DOM', () => {
    expect(() =>
      renderToString(
        <NumberField defaultValue={2} min={0} max={10} step={1} />,
      ),
    ).not.toThrow();
  });

  it('renders CopyButton without a DOM', () => {
    expect(() =>
      renderToString(<CopyButton value="hello" label="Copy" />),
    ).not.toThrow();
  });

  it('renders Form without a DOM', () => {
    expect(() =>
      renderToString(
        <Form>
          <input type="email" name="email" required />
          <button type="submit">Go</button>
        </Form>,
      ),
    ).not.toThrow();
  });

  it('renders Command palette without a DOM', () => {
    expect(() =>
      renderToString(
        <Dialog id="cmdk">
          <Command>
            <Command.Input placeholder="Search" />
            <Command.List>
              <Item>One</Item>
            </Command.List>
          </Command>
        </Dialog>,
      ),
    ).not.toThrow();
  });

  it('renders TagsInput without a DOM', () => {
    expect(() =>
      renderToString(
        <TagsInput>
          <TagsInput.Tag name="tags" value="a" />
          <TagsInput.Field placeholder="Add…" />
        </TagsInput>,
      ),
    ).not.toThrow();
  });

  it('renders PasswordInput without a DOM', () => {
    expect(() =>
      renderToString(<PasswordInput name="password" placeholder="Password" />),
    ).not.toThrow();
  });

  it('renders Hotkey without a DOM', () => {
    expect(() =>
      renderToString(
        <Hotkey keys="mod+k" command="show-modal" commandfor="cmdk" />,
      ),
    ).not.toThrow();
  });
});
