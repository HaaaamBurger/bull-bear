import { describe, expect, it } from 'vitest';
import { DEFAULT_CATALOG } from '@/data';
import {
  ANALYST_ACCURACY,
  HEDGE_DURATION_DAYS,
  INSIDER_FINE,
  LEVERAGE_AMOUNT,
  LEVERAGE_DURATION_DAYS,
  LEVERAGE_INTEREST,
  MAX_HAND_SIZE,
  STARTING_HAND_SIZE,
  TICKS_PER_DAY,
  TICKS_PER_MONTH,
} from '../config';
import { findCompany, findSector } from '../market/market';
import { reportEarnings } from '../market/earnings';
import type { GameResult } from '../result';
import { buildGame, withPlayer } from '../testing/fixtures';
import { advanceTicks } from '../turn/advance-tick';
import type { ActionCardType, GameState } from '../types';
import type { CardPlay } from './card.types';
import { hedgePayout, settleCardEffects } from './card-effects';
import { drawCard } from './hand';
import { playCard } from './play-card';

const COMPANY_ID = 'nova';
const CALM_CATALOG = { ...DEFAULT_CATALOG, lifeEvents: [], deals: [] };
const SAMPLE_SIZE = 400;
const ACCURACY_TOLERANCE = 0.08;

function withHand(state: GameState, types: ActionCardType[]): GameState {
  const hand = types.map((type, index) => ({ id: `test-card-${index}`, type }));
  return withPlayer(state, { cards: { ...state.player.cards, hand } });
}

function unwrap(result: GameResult<CardPlay>): CardPlay {
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

function play(state: GameState, targetCompanyId: string | null = null): CardPlay {
  return unwrap(playCard(state, DEFAULT_CATALOG, { cardId: 'test-card-0', targetCompanyId }));
}

function withPrice(state: GameState, companyId: string, price: number): GameState {
  const companies = state.market.companies.map((company) =>
    company.id === companyId ? { ...company, price } : company,
  );
  return { ...state, market: { ...state.market, companies } };
}

describe('hand', () => {
  it('starts with a few cards', () => {
    expect(buildGame().player.cards.hand).toHaveLength(STARTING_HAND_SIZE);
  });

  it('draws a card every third payday', () => {
    const game = withHand(buildGame(), []);
    const afterTwoMonths = advanceTicks(game, CALM_CATALOG, TICKS_PER_MONTH * 2);
    expect(afterTwoMonths.player.cards.hand).toHaveLength(0);
    const afterThreeMonths = advanceTicks(afterTwoMonths, CALM_CATALOG, TICKS_PER_MONTH);
    expect(afterThreeMonths.player.cards.hand).toHaveLength(1);
    expect(afterThreeMonths.notices.at(-1)).toMatchObject({ kind: 'CARD_DRAWN' });
  });

  it('never holds more than the hand limit', () => {
    const full = withHand(
      buildGame(),
      Array.from({ length: MAX_HAND_SIZE }, () => 'HEDGE'),
    );
    expect(drawCard(full, { pickWeighted: () => 'ANALYST' } as never)).toBe(full);
  });
});

describe('playCard', () => {
  it('rejects unknown cards and missing targets', () => {
    const game = withHand(buildGame(), ['ANALYST']);
    expect(playCard(game, DEFAULT_CATALOG, { cardId: 'nope', targetCompanyId: null })).toEqual({
      ok: false,
      error: 'UNKNOWN_CARD',
    });
    expect(playCard(game, DEFAULT_CATALOG, { cardId: 'test-card-0', targetCompanyId: null })).toEqual({
      ok: false,
      error: 'TARGET_REQUIRED',
    });
  });

  it('removes the played card from the hand', () => {
    const { state } = play(withHand(buildGame(), ['FORECAST', 'HEDGE']));
    expect(state.player.cards.hand.map((card) => card.type)).toEqual(['HEDGE']);
  });
});

describe('analyst card', () => {
  it('predicts the next earnings surprise with the configured accuracy', () => {
    const base = withHand(buildGame(), ['ANALYST']);
    const sector = findSector(DEFAULT_CATALOG.sectors, findCompany(base.market, COMPANY_ID)!.sectorId);
    const hits = Array.from({ length: SAMPLE_SIZE }, (_, seed) => {
      const { state, outcome } = play({ ...base, rngState: seed + 1 }, COMPANY_ID);
      const company = findCompany(state.market, COMPANY_ID)!;
      const report = reportEarnings({ company, sector, phase: state.market.phase, month: 0 }, {
        nextNormal: () => 0,
      } as never);
      const predictedBeat = outcome.type === 'ANALYST' && outcome.predictedBeat;
      return report.surprise > 0 === predictedBeat;
    }).filter(Boolean).length;
    expect(hits / SAMPLE_SIZE).toBeCloseTo(ANALYST_ACCURACY, 1);
    expect(Math.abs(hits / SAMPLE_SIZE - ANALYST_ACCURACY)).toBeLessThan(ACCURACY_TOLERANCE);
  });

  it('remembers the call until the report', () => {
    const { state } = play(withHand(buildGame(), ['ANALYST']), COMPANY_ID);
    expect(state.player.cards.analystCalls).toEqual([expect.objectContaining({ companyId: COMPANY_ID })]);
  });
});

describe('insider card', () => {
  it('schedules real news in the told direction and may charge a fine', () => {
    const game = withPlayer(withHand(buildGame(), ['INSIDER']), { cash: 10_000 });
    const { state, outcome } = play(game, COMPANY_ID);
    if (outcome.type !== 'INSIDER') throw new Error('wrong outcome');
    expect([0, INSIDER_FINE]).toContain(outcome.fine);
    expect(state.player.cash).toBe(10_000 - outcome.fine);
    expect(state.news.scheduled).toHaveLength(1);
    const later = advanceTicks(state, CALM_CATALOG, outcome.delayDays * TICKS_PER_DAY + 1);
    const released = later.news.history.at(-1)!;
    expect(later.news.history.some((news) => news.id === state.news.scheduled[0]!.news.id)).toBe(true);
    expect(released.impact > 0).toBe(outcome.isPositive);
    expect(later.player.cards.insiderTips).toEqual([]);
  });
});

describe('hedge card', () => {
  it('needs something to protect', () => {
    const game = withHand(buildGame(), ['HEDGE']);
    expect(playCard(game, DEFAULT_CATALOG, { cardId: 'test-card-0', targetCompanyId: null })).toEqual({
      ok: false,
      error: 'NOTHING_TO_HEDGE',
    });
  });

  it('pays back the drop in value when it expires', () => {
    const base = withHand(withPrice(buildGame(), COMPANY_ID, 100), ['HEDGE']);
    const game = withPlayer(base, {
      cash: 0,
      holdings: [{ companyId: COMPANY_ID, quantity: 10, averagePrice: 100 }],
    });
    const { state } = play(game);
    const hedge = state.player.cards.hedges[0]!;
    expect(hedge.expiresAtTick).toBe(HEDGE_DURATION_DAYS * TICKS_PER_DAY);
    const settled = settleCardEffects(withPrice(state, COMPANY_ID, 60), hedge.expiresAtTick);
    expect(settled.player.cash).toBe(10 * (100 - 60));
    expect(settled.player.cards.hedges).toEqual([]);
    expect(settled.notices.at(-1)).toMatchObject({ kind: 'HEDGE_PAYOUT', amount: 400 });
  });

  it('pays nothing when prices rose and only covers shares still held', () => {
    const base = withHand(withPrice(buildGame(), COMPANY_ID, 100), ['HEDGE']);
    const game = withPlayer(base, { holdings: [{ companyId: COMPANY_ID, quantity: 10, averagePrice: 100 }] });
    const { state } = play(game);
    const hedge = state.player.cards.hedges[0]!;
    expect(hedgePayout(hedge, state.player, withPrice(state, COMPANY_ID, 130).market.companies)).toBe(0);
    const partlySold = {
      ...state.player,
      holdings: [{ companyId: COMPANY_ID, quantity: 4, averagePrice: 100 }],
    };
    expect(hedgePayout(hedge, partlySold, withPrice(state, COMPANY_ID, 50).market.companies)).toBe(200);
  });
});

describe('leverage card', () => {
  it('lends cash now and takes it back with interest later', () => {
    const base = withPlayer(withHand(buildGame(), ['LEVERAGE']), {
      cash: 0,
      salary: 0,
      expenses: [],
      liabilities: [],
    });
    const game = { ...base, market: { ...base.market, interestRate: 0 } };
    const { state, outcome } = play(game);
    if (outcome.type !== 'LEVERAGE') throw new Error('wrong outcome');
    expect(outcome.amount).toBe(LEVERAGE_AMOUNT.min);
    expect(state.player.cash).toBe(LEVERAGE_AMOUNT.min);
    expect(outcome.repayAmount).toBe(LEVERAGE_AMOUNT.min * (1 + LEVERAGE_INTEREST));
    const repaid = advanceTicks(state, CALM_CATALOG, LEVERAGE_DURATION_DAYS * TICKS_PER_DAY + 1);
    expect(repaid.player.cash).toBeCloseTo(-LEVERAGE_AMOUNT.min * LEVERAGE_INTEREST);
    expect(repaid.player.liabilities).toEqual([]);
    expect(repaid.notices.some((notice) => notice.kind === 'MARGIN_REPAID')).toBe(true);
  });
});

describe('forecast card', () => {
  it('tells the phase the market will switch to next month', () => {
    const { state, outcome } = play(withHand(buildGame(), ['FORECAST']));
    if (outcome.type !== 'FORECAST') throw new Error('wrong outcome');
    const nextMonth = advanceTicks(state, CALM_CATALOG, TICKS_PER_MONTH);
    expect(nextMonth.market.phase).toBe(outcome.phase);
    expect(nextMonth.player.cards.macroForecast).toBeNull();
  });
});
