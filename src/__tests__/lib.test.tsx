import {describe, expect, it} from 'vitest';
import {transition} from '../lib/motion';

describe('lib helpers', () => {
  it('transition runs the callback synchronously when unsupported', () => {
    let ran = false;
    transition(() => {
      ran = true;
    });
    expect(ran).toBe(true);
  });
});
