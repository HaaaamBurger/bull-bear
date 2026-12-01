import { describe, expect, it } from 'vitest';
import { DEEP_DRAWDOWN_RATIO, INSIGHT_LIMIT, MARGIN_LOAN_ID_PREFIX } from '../config';
import { buildGame, withPlayer } from '../testing/fixtures';
import type { GameState } from '../types';
import { runInsights } from './run-insights';
import { computeRunStats, type RunStats } from './run-stats';

const rentalAsset = { id: 'flat', nameKey: 'flat', cost: 30_000, monthlyIncome: 500 };

function insightsOf(state: GameState, stats: Partial<RunStats> = {}) {
  return runInsights(state, { ...computeRunStats(state), drawdownRatio: 0, ...stats });
}

describe('runInsights', () => {
  it('puts a bankruptcy first', () => {
    expect(insightsOf(buildGame({ status: 'LOST' }))[0]).toBe('CASH_RAN_OUT');
  });

  it('flags an unpaid margin loan and a deep drawdown', () => {
    const state = withPlayer(buildGame(), {
      liabilities: [
        { id: `${MARGIN_LOAN_ID_PREFIX}1`, nameKey: 'margin-loan', balance: 100, monthlyPayment: 0 },
      ],
    });
    expect(insightsOf(state, { drawdownRatio: DEEP_DRAWDOWN_RATIO })).toEqual(
      expect.arrayContaining(['MARGIN_DEBT_LEFT', 'DEEP_DRAWDOWN']),
    );
  });

  it('notes a run without any deals', () => {
    expect(insightsOf(buildGame())).toContain('NO_DEALS');
  });

  it('credits deals when they bring most of the passive income', () => {
    const state = withPlayer(buildGame(), { otherAssets: [rentalAsset] });
    expect(insightsOf(state)).toContain('DEALS_PAID_OFF');
    expect(insightsOf(state)).not.toContain('NO_DEALS');
  });

  it('returns at most the insight limit', () => {
    const state = withPlayer(buildGame({ status: 'LOST' }), {
      lifestyle: 'LAVISH',
      liabilities: [
        { id: `${MARGIN_LOAN_ID_PREFIX}1`, nameKey: 'margin-loan', balance: 100, monthlyPayment: 0 },
      ],
    });
    expect(insightsOf(state, { drawdownRatio: 1 })).toHaveLength(INSIGHT_LIMIT);
  });
});
