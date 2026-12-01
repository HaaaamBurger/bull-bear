import { describe, expect, it } from 'vitest';
import { DEFAULT_CATALOG } from '@/data';
import { absoluteTick } from '../clock';
import { PRICE_DRIVER_LIMIT, PRICE_DRIVER_WINDOW_DAYS } from '../config';
import { buildGame } from '../testing/fixtures';
import type { NewsEvent } from '../types';
import { findSector, priceChangeOverDays } from './market';
import { explainPriceMove, type PriceMoveInput } from './price-drivers';

function inputFor(newsHistory: NewsEvent[]): PriceMoveInput {
  const game = buildGame();
  const company = game.market.companies[0]!;
  return {
    company,
    sector: findSector(DEFAULT_CATALOG.sectors, company.sectorId),
    phase: game.market.phase,
    interestRate: game.market.interestRate,
    newsHistory,
    nowTick: absoluteTick(game),
  };
}

function bigNews(input: PriceMoveInput): NewsEvent {
  return {
    id: 'news-big',
    templateId: 'company-big-contract',
    tone: 'POSITIVE',
    target: { kind: 'COMPANY', companyId: input.company.id },
    impact: 0.3,
    halfLifeDays: 1,
    publishedMonth: 0,
    publishedDay: 0,
    publishedTick: input.nowTick - 10,
    earnings: null,
  };
}

describe('explainPriceMove', () => {
  it('reports the price change over the driver window', () => {
    const input = inputFor([]);
    const explanation = explainPriceMove(input);
    expect(explanation.change).toBeCloseTo(priceChangeOverDays(input.company, PRICE_DRIVER_WINDOW_DAYS));
    expect(explanation.drivers.length).toBeLessThanOrEqual(PRICE_DRIVER_LIMIT);
  });

  it('puts a strong recent news item at the top', () => {
    const base = inputFor([]);
    const news = bigNews(base);
    const [top] = explainPriceMove({ ...base, newsHistory: [news] }).drivers;
    expect(top).toMatchObject({ kind: 'NEWS', news: { id: news.id } });
    expect(top!.effect).toBeGreaterThan(0.1);
  });

  it('ignores news about other companies', () => {
    const base = inputFor([]);
    const news = { ...bigNews(base), target: { kind: 'COMPANY' as const, companyId: 'someone-else' } };
    const drivers = explainPriceMove({ ...base, newsHistory: [news] }).drivers;
    expect(drivers.some((driver) => driver.kind === 'NEWS')).toBe(false);
  });
});
