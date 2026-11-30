import { describe, expect, it } from 'vitest';
import { DEFAULT_CATALOG } from '@/data';
import { TICKS_PER_MONTH } from '../config';
import { netWorth } from '../player/finance';
import { buildGame } from '../testing/fixtures';
import { advanceTicks } from '../turn/advance-tick';
import { computeRunStats, maxDrawdown } from './run-stats';

describe('maxDrawdown', () => {
  it('is zero for an empty or rising history', () => {
    expect(maxDrawdown([])).toBe(0);
    expect(maxDrawdown([1, 2, 3])).toBe(0);
  });

  it('measures the deepest fall from a running peak', () => {
    expect(maxDrawdown([100, 80, 120, 70, 130])).toBe(50);
  });

  it('works with negative net worth', () => {
    expect(maxDrawdown([-1000, -3000, -500])).toBe(2000);
  });
});

describe('run record', () => {
  it('starts with the starting net worth and index value', () => {
    const game = buildGame();
    expect(game.run.netWorthHistory).toEqual([netWorth(game.player, game.market.companies)]);
    expect(game.run.startIndexValue).toBe(game.market.index.value);
  });

  it('records net worth at the end of each month', () => {
    const game = advanceTicks({ ...buildGame(), pendingLifeEvent: null }, DEFAULT_CATALOG, TICKS_PER_MONTH);
    expect(game.run.netWorthHistory).toHaveLength(2);
  });
});

describe('computeRunStats', () => {
  it('reports index return relative to the start', () => {
    const game = buildGame();
    const moved = {
      ...game,
      market: { ...game.market, index: { ...game.market.index, value: game.run.startIndexValue * 1.1 } },
    };
    expect(computeRunStats(moved).indexReturn).toBeCloseTo(0.1);
  });

  it('includes the current net worth in drawdown', () => {
    const game = buildGame();
    const start = game.run.netWorthHistory[0] ?? 0;
    const poorer = { ...game, player: { ...game.player, cash: game.player.cash - 1000 } };
    expect(computeRunStats(poorer).maxDrawdown).toBe(1000);
    expect(netWorth(poorer.player, poorer.market.companies)).toBe(start - 1000);
  });
});
