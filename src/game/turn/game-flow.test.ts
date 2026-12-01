import { describe, expect, it } from 'vitest';
import { DEFAULT_CATALOG } from '@/data';
import {
  BANKRUPTCY_NEGATIVE_CASH_MONTHS,
  DAYS_PER_MONTH,
  HISTORY_MONTHS,
  MIN_PRICE,
  MARGIN_LOAN_ID_PREFIX,
  TICKS_PER_DAY,
  TICKS_PER_MONTH,
} from '../config';
import { buildGame, TEST_PROFESSION_ID, TEST_SEED, withPlayer } from '../testing/fixtures';
import type { GameState } from '../types';
import { advanceTick, advanceTicks } from './advance-tick';
import { createNewGame } from './new-game';

const MONTHS_TO_SIMULATE = 36;

function playMonths(state: GameState, months: number): GameState {
  let current = state;
  for (let month = 0; month < months; month += 1) {
    current = advanceTicks(
      { ...current, pendingLifeEvent: null, status: 'PLAYING' },
      DEFAULT_CATALOG,
      TICKS_PER_MONTH,
    );
  }
  return current;
}

describe('new game', () => {
  it('pre-generates daily candles for every company', () => {
    const game = buildGame();
    game.market.companies.forEach((company) =>
      expect(company.history).toHaveLength(HISTORY_MONTHS * DAYS_PER_MONTH),
    );
    expect(game).toMatchObject({ month: 0, day: 0, tickInDay: 0 });
  });

  it('builds index history alongside company history', () => {
    const { index } = buildGame().market;
    expect(index.history).toHaveLength(HISTORY_MONTHS * DAYS_PER_MONTH);
    expect(index.value).toBe(index.history.at(-1)!.close);
  });

  it('runs earnings reports during history', () => {
    buildGame().market.companies.forEach((company) => expect(company.lastEarnings).not.toBeNull());
  });

  it('is deterministic for a seed', () => {
    expect(createNewGame(DEFAULT_CATALOG, TEST_PROFESSION_ID, TEST_SEED)).toEqual(
      createNewGame(DEFAULT_CATALOG, TEST_PROFESSION_ID, TEST_SEED),
    );
  });
});

describe('advanceTick', () => {
  it('is deterministic for the same state', () => {
    const game = buildGame();
    expect(playMonths(game, 3)).toEqual(playMonths(game, 3));
  });

  it('adds one candle per trading day', () => {
    const game = buildGame();
    const afterOneDay = advanceTicks(game, DEFAULT_CATALOG, TICKS_PER_DAY);
    const candles = game.market.companies[0]!.history.length;
    expect(afterOneDay.day).toBe(1);
    expect(afterOneDay.market.companies[0]!.history).toHaveLength(candles + 1);
  });

  it('keeps prices above MIN_PRICE over a long game', () => {
    playMonths(buildGame(), MONTHS_TO_SIMULATE).market.companies.forEach((company) =>
      expect(company.price).toBeGreaterThanOrEqual(MIN_PRICE),
    );
  });

  it('pays salary automatically when the month ends', () => {
    const game = withPlayer(buildGame(), {
      cash: 0,
      salary: 1000,
      expenses: [{ id: 'rent', nameKey: 'rent', amount: 300 }],
      liabilities: [{ id: 'loan', nameKey: 'loan', balance: 1000, monthlyPayment: 100 }],
    });
    const beforeMonthEnd = advanceTicks(game, DEFAULT_CATALOG, TICKS_PER_MONTH - 1);
    expect(beforeMonthEnd.player.cash).toBe(0);
    const afterMonthEnd = advanceTick(beforeMonthEnd, DEFAULT_CATALOG);
    expect(afterMonthEnd.month).toBe(1);
    expect(afterMonthEnd.player.cash).toBe(600);
    expect(afterMonthEnd.lastSettlement).toMatchObject({ month: 0, cashFlow: 600 });
  });

  it('applies inflation to living expenses after the month closes', () => {
    const game = withPlayer(buildGame(), { expenses: [{ id: 'rent', nameKey: 'rent', amount: 1000 }] });
    const afterMonthEnd = advanceTicks(game, DEFAULT_CATALOG, TICKS_PER_MONTH);
    expect(afterMonthEnd.lastSettlement).toMatchObject({ livingExpenses: 1000 });
    expect(afterMonthEnd.economy.priceLevel).toBeGreaterThan(1);
    expect(afterMonthEnd.player.expenses[0]?.amount).toBeGreaterThan(1000);
  });

  it('stops time while a life event is pending', () => {
    const game = buildGame({ pendingLifeEvent: DEFAULT_CATALOG.lifeEvents[0]! });
    expect(advanceTick(game, DEFAULT_CATALOG)).toBe(game);
  });

  it('declares victory at the end of the day when passive income covers expenses', () => {
    const game = withPlayer(buildGame(), {
      otherAssets: [{ id: 'biz', nameKey: 'biz', cost: 0, monthlyIncome: 100_000 }],
    });
    const beforeDayEnds = advanceTicks(game, DEFAULT_CATALOG, TICKS_PER_DAY - 1);
    expect(beforeDayEnds.status).toBe('PLAYING');
    expect(advanceTick(beforeDayEnds, DEFAULT_CATALOG).status).toBe('WON');
  });

  it('does not win while a margin loan is outstanding', () => {
    const game = withPlayer(buildGame(), {
      otherAssets: [{ id: 'biz', nameKey: 'biz', cost: 0, monthlyIncome: 100_000 }],
      liabilities: [
        { id: `${MARGIN_LOAN_ID_PREFIX}1`, nameKey: 'margin-loan', balance: 5000, monthlyPayment: 0 },
      ],
    });
    expect(advanceTicks(game, DEFAULT_CATALOG, TICKS_PER_DAY).status).toBe('PLAYING');
  });

  it('does not win on net worth alone', () => {
    const game = withPlayer(buildGame(), { cash: 1_000_000 });
    expect(advanceTicks(game, DEFAULT_CATALOG, TICKS_PER_DAY).status).toBe('PLAYING');
  });

  it('declares bankruptcy after consecutive months of negative cash', () => {
    const game = withPlayer(buildGame(), {
      cash: -100_000,
      salary: 0,
      monthsWithNegativeCash: BANKRUPTCY_NEGATIVE_CASH_MONTHS - 1,
    });
    expect(advanceTicks(game, DEFAULT_CATALOG, TICKS_PER_MONTH).status).toBe('LOST');
  });
});
