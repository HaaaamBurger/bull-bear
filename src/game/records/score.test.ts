import { describe, expect, it } from 'vitest';
import {
  SCORE_GOAL_POINTS,
  SCORE_RESILIENCE_POINTS,
  SCORE_SLOWEST_WIN_MONTHS,
  SCORE_SPEED_POINTS,
} from '../config';
import { computeScore } from './score';

const PERFECT_RUN = { goalProgress: 1, drawdownRatio: 0, monthsPlayed: 0, isWon: true };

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

  it('gives no goal points without passive income', () => {
    const score = computeScore({ ...PERFECT_RUN, goalProgress: 0, isWon: false });
    expect(score).toBe(SCORE_RESILIENCE_POINTS);
  });

  it('removes resilience points when the drawdown wipes out the peak', () => {
    const score = computeScore({ ...PERFECT_RUN, drawdownRatio: 1 });
    expect(score).toBe(SCORE_GOAL_POINTS + SCORE_SPEED_POINTS);
  });
});
