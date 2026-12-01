import { describe, expect, it } from 'vitest';
import { animationProgress, interpolate } from './animationProgress';

describe('animationProgress', () => {
  it('clamps frames that predate the start to zero', () => {
    expect(animationProgress(1_000, 3_600_000, 600)).toBe(0);
  });

  it('clamps finished animations to one', () => {
    expect(animationProgress(10_000, 0, 600)).toBe(1);
  });

  it('keeps an interpolated value between its ends for any frame time', () => {
    [-1e9, 0, 300, 1e9].forEach((now) => {
      const value = interpolate(100, 200, animationProgress(now, 0, 600));
      expect(value).toBeGreaterThanOrEqual(100);
      expect(value).toBeLessThanOrEqual(200);
    });
  });
});
