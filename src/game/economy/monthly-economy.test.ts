import { describe, expect, it } from 'vitest';
import {
  INFLATION_ALERT_ABOVE,
  INFLATION_HIGH_TEMPLATE_ID,
  NEUTRAL_INTEREST_RATE,
  RATE_CUT_TEMPLATE_ID,
  RATE_HIKE_TEMPLATE_ID,
} from '../config';
import { createRng } from '../random/rng';
import { buildGame } from '../testing/fixtures';
import type { GameState } from '../types';
import { inflationNews, rateChangeNews } from './economy-news';
import { inflationPullFor } from './inflation';
import { applyMonthlyEconomy } from './monthly-economy';

const DECISION_MONTH = 1;
const QUIET_MONTH = 0;

function withEconomy(inflationRate: number, interestRate = NEUTRAL_INTEREST_RATE): GameState {
  const game = buildGame();
  return {
    ...game,
    economy: { ...game.economy, inflationRate },
    market: { ...game.market, interestRate },
  };
}

const latestNews = (state: GameState) => state.news.history.at(-1);

describe('rate and inflation news', () => {
  it('turns a hike into negative market news and a cut into positive', () => {
    expect(rateChangeNews(0.05, 0.055)).toMatchObject({
      templateId: RATE_HIKE_TEMPLATE_ID,
      tone: 'NEGATIVE',
    });
    expect(rateChangeNews(0.05, 0.045)).toMatchObject({ templateId: RATE_CUT_TEMPLATE_ID, tone: 'POSITIVE' });
    expect(rateChangeNews(0.05, 0.05)).toBeNull();
  });

  it('reports high inflation only when it crosses the alert level', () => {
    expect(inflationNews(0.05, INFLATION_ALERT_ABOVE + 0.001)?.templateId).toBe(INFLATION_HIGH_TEMPLATE_ID);
    expect(inflationNews(0.07, 0.075)).toBeNull();
  });
});

describe('applyMonthlyEconomy', () => {
  it('hikes the rate and publishes news when inflation runs hot', () => {
    const state = applyMonthlyEconomy(withEconomy(0.09), DECISION_MONTH, createRng(1));
    expect(state.market.interestRate).toBeGreaterThan(NEUTRAL_INTEREST_RATE);
    expect(latestNews(state)?.templateId).toBe(RATE_HIKE_TEMPLATE_ID);
  });

  it('keeps the rate between decision months', () => {
    const state = applyMonthlyEconomy(withEconomy(0.09), QUIET_MONTH, createRng(1));
    expect(state.market.interestRate).toBe(NEUTRAL_INTEREST_RATE);
  });

  it('pulls inflation down when the rate is high', () => {
    expect(inflationPullFor('STABLE', 0.08)).toBeLessThan(inflationPullFor('STABLE', NEUTRAL_INTEREST_RATE));
  });
});
