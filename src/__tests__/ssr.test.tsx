import {expect, it} from 'vitest';
import renderToString from 'preact-render-to-string';
import {Rating, TagsInput} from '../index';

it('renders without a DOM', () => {
  const html = renderToString(
    <>
      <Rating name="score" defaultValue={3} />
      <TagsInput aria-label="Tags"><TagsInput.Tag name="tags" value="a" /><input form="" /></TagsInput>
    </>,
  );
  for (const k of ['rating', 'tags-input', 'chip']) {
    expect(html).toContain(`k="${k}"`);
  }
});
