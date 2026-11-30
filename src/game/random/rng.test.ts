import { describe, expect, it } from 'vitest';
import { createRng } from './rng';

const SAMPLE_SIZE = 1000;

describe('createRng', () => {
  it('produces the same sequence for the same seed', () => {
    const first = createRng(7);
    const second = createRng(7);
    const firstValues = Array.from({ length: 10 }, () => first.nextFloat());
    const secondValues = Array.from({ length: 10 }, () => second.nextFloat());
    expect(firstValues).toEqual(secondValues);
  });

  it('produces different sequences for different seeds', () => {
    expect(createRng(1).nextFloat()).not.toEqual(createRng(2).nextFloat());
  });

  it('resumes from a saved state', () => {
    const rng = createRng(99);
    rng.nextFloat();
    const resumed = createRng(rng.getState());
    expect(resumed.nextFloat()).toEqual(rng.nextFloat());
  });

  it('keeps floats in [0, 1) and ints within bounds', () => {
    const rng = createRng(3);
    for (let i = 0; i < SAMPLE_SIZE; i += 1) {
      const float = rng.nextFloat();
      const int = rng.nextInt(2, 5);
      expect(float).toBeGreaterThanOrEqual(0);
      expect(float).toBeLessThan(1);
      expect(int).toBeGreaterThanOrEqual(2);
      expect(int).toBeLessThanOrEqual(5);
    }
  });

  it('never picks zero-weight items', () => {
    const rng = createRng(5);
    const picks = Array.from({ length: SAMPLE_SIZE }, () =>
      rng.pickWeighted(['never', 'always'], (item) => (item === 'never' ? 0 : 1)),
    );
    expect(picks).not.toContain('never');
  });
});
