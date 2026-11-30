import { describe, expect, it } from 'vitest';
import { DAYS_PER_MONTH, TICKS_PER_DAY } from './config';
import { nextClock } from './clock';

describe('nextClock', () => {
  it('moves ticks, then days, then months and returns only clock fields', () => {
    const extra = { market: 'should not leak' };
    expect(nextClock({ month: 0, day: 0, tickInDay: 0, ...extra } as never)).toEqual({
      month: 0,
      day: 0,
      tickInDay: 1,
    });
    expect(nextClock({ month: 0, day: 3, tickInDay: TICKS_PER_DAY - 1 })).toEqual({
      month: 0,
      day: 4,
      tickInDay: 0,
    });
    expect(nextClock({ month: 0, day: DAYS_PER_MONTH - 1, tickInDay: TICKS_PER_DAY - 1 })).toEqual({
      month: 1,
      day: 0,
      tickInDay: 0,
    });
  });
});
