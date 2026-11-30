import { describe, expect, it } from 'vitest';
import {
  SCORE_GOAL_POINTS,
  SCORE_RESILIENCE_POINTS,
  SCORE_SLOWEST_WIN_MONTHS,
  SCORE_SPEED_POINTS,
  TARGET_NET_WORTH,
} from '../config';
import { computeScore } from './score';

const PERFECT_RUN = { netWorth: TARGET_NET_WORTH, maxDrawdown: 0, monthsPlayed: 0, isWon: true };

describe('computeScore', () => {
  it('gives full points for an instant win without drawdown', () => {
    expect(computeScore(PERFECT_RUN)).toBe(SCORE_GOAL_POINTS + SCORE_SPEED_POINTS + SCORE_RESILIENCE_POINTS);
  });

  it('gives no speed points to a lost run', () => {
    expect(computeScore({ ...PERFECT_RUN, isWon: false })).toBe(SCORE_GOAL_POINTS + SCORE_RESILIENCE_POINTS);
  });

  it('gives no speed points to a win slower than the reference', () => {
    const score = computeScore({ ...PERFECT_RUN, monthsPlayed: SCORE_SLOWEST_WIN_MONTHS + 1 });
    expect(score).toBe(SCORE_GOAL_POINTS + SCORE_RESILIENCE_POINTS);
  });

  it('gives no goal points for negative net worth', () => {
    const score = computeScore({ ...PERFECT_RUN, netWorth: -5000, isWon: false });
    expect(score).toBe(SCORE_RESILIENCE_POINTS);
  });

  it('removes resilience points as drawdown reaches the target', () => {
    const score = computeScore({ ...PERFECT_RUN, maxDrawdown: TARGET_NET_WORTH });
    expect(score).toBe(SCORE_GOAL_POINTS + SCORE_SPEED_POINTS);
  });
});
