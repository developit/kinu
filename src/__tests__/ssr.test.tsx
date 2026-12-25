import {expect, it} from 'vitest';
import renderToString from 'preact-render-to-string';
import {Badge, Code, Grid, Indicator, Rating, Row, Stack, Stepper, TagsInput} from '../index';

it('renders without a DOM', () => {
  const html = renderToString(
    <Stack gap="md" align="center" justify="between">
      <Row wrap>
        <Indicator placement="top-end"><Badge>3</Badge></Indicator>
        <Code>npm i kinu</Code>
      </Row>
      <Grid min="sm" cols={3}>
        <Rating name="score" defaultValue={3} />
        <TagsInput aria-label="Tags"><TagsInput.Tag name="tags" value="a" /><input form="" /></TagsInput>
      </Grid>
      <Stepper><Stepper.Step state="complete">Cart</Stepper.Step></Stepper>
    </Stack>,
  );
  for (const k of ['stack', 'row', 'indicator', 'badge', 'code', 'grid', 'rating', 'tags-input', 'chip', 'steps', 'step']) {
    expect(html).toContain(`k="${k}"`);
  }
});
