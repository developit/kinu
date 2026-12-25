import {expect, it} from 'vitest';
import renderToString from 'preact-render-to-string';
import {Badge, Grid, Rating, Row, Stack, TagsInput} from '../index';

it('renders without a DOM', () => {
  const html = renderToString(
    <Stack gap="md" align="center" justify="between">
      <Row wrap>
        <Badge>3</Badge>
      </Row>
      <Grid min="sm" cols={3}>
        <Rating name="score" defaultValue={3} />
        <TagsInput aria-label="Tags"><TagsInput.Tag name="tags" value="a" /><input form="" /></TagsInput>
      </Grid>
    </Stack>,
  );
  for (const k of ['stack', 'row', 'badge', 'grid', 'rating', 'tags-input', 'chip']) {
    expect(html).toContain(`k="${k}"`);
  }
});
