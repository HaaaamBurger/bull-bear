import { describe, expect, it } from 'vitest';
import { DEAL_MAKER_ASSETS, FAST_WIN_MONTHS, MASTER_SCORE } from '../config';
import { buildGame, withPlayer } from '../testing/fixtures';
import type { GameState } from '../types';
import { earnedAchievements } from './achievements';
import { computeRunStats, type RunStats } from './run-stats';

function earned(state: GameState, stats: Partial<RunStats> = {}) {
  return earnedAchievements(state, { ...computeRunStats(state), ...stats });
}

describe('earnedAchievements', () => {
  it('earns nothing in a fresh game', () => {
    expect(earned(buildGame(), { score: 0 })).toEqual([]);
  });

  it('earns win achievements for a fast debt-free win', () => {
    const won = withPlayer(buildGame({ status: 'WON', month: FAST_WIN_MONTHS }), { liabilities: [] });
    expect(earned(won, { score: 0 })).toEqual(expect.arrayContaining(['FIRST_WIN', 'FAST_WIN', 'DEBT_FREE']));
  });

  it('does not earn a fast win after the limit', () => {
    const slow = buildGame({ status: 'WON', month: FAST_WIN_MONTHS + 1 });
    expect(earned(slow, { score: 0 })).not.toContain('FAST_WIN');
  });

  it('earns daily and master achievements', () => {
    const daily = buildGame({ challenge: { dateKey: '2026-11-30' } });
    expect(earned(daily, { score: MASTER_SCORE })).toEqual(['DAILY_FINISHER', 'MASTER_SCORE']);
  });

  it('earns the board achievement after a proposal', () => {
    const game = withPlayer(buildGame(), {
      boardDecisions: [{ companyId: 'acme', month: 1, proposal: 'BUYBACK', isApproved: true }],
    });
    expect(earned(game, { score: 0 })).toContain('BOARD_MEMBER');
  });

  it('earns deal maker for owning enough businesses', () => {
    const asset = { id: 'flat', nameKey: 'flat', cost: 1000, monthlyIncome: 50 };
    const owner = withPlayer(buildGame(), {
      otherAssets: Array.from({ length: DEAL_MAKER_ASSETS }, (_, index) => ({
        ...asset,
        id: `flat-${index}`,
      })),
    });
    expect(earned(owner, { score: 0 })).toContain('DEAL_MAKER');
  });
});
