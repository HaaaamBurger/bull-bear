import {
  INITIAL_PHASE,
  INITIAL_PRICE_DEVIATION,
  MIN_EPS,
  MOOD_THRESHOLDS,
  NEUTRAL_INTEREST_RATE,
  SENTIMENT_WINDOW_DAYS,
} from '../config';
import { roundMoney } from '../math';
import { isCompanyTargeted, totalNewsImpactOn } from '../news/impact';
import type { Rng } from '../random/rng';
import type {
  Company,
  CompanySeed,
  GameClock,
  MarketMood,
  MarketState,
  NewsEvent,
  PriceCandle,
  Sector,
} from '../types';
import { nextPhase } from './phase';
import { createMarketIndex, updateMarketIndex } from './market-index';
import { appendTickToHistory, nextTickPrice, randomWick } from './price';
import { fairValue } from './valuation';

export type MarketTickContext = {
  sectors: Sector[];
  activeNews: NewsEvent[];
  clock: GameClock;
  nowTick: number;
};

export function createMarket(seeds: CompanySeed[], sectors: Sector[], rng: Rng): MarketState {
  const companies = seeds.map((seed) => createCompany(seed, findSector(sectors, seed.sectorId), rng));
  return {
    companies,
    index: createMarketIndex(companies),
    phase: INITIAL_PHASE,
    presetNextPhase: null,
    sentiment: 0,
    interestRate: NEUTRAL_INTEREST_RATE,
  };
}

export function advanceMarketPhase(market: MarketState, rng: Rng): MarketState {
  const phase = market.presetNextPhase ?? nextPhase(market.phase, rng);
  return { ...market, phase, presetNextPhase: null };
}

export function moveMarketTick(market: MarketState, context: MarketTickContext, rng: Rng): MarketState {
  const companies = market.companies.map((company) => moveCompanyTick(company, market, context, rng));
  const index = updateMarketIndex(market.index, companies, context.clock);
  return {
    ...market,
    companies,
    index,
    sentiment: changeOverDays(index.history, index.value, SENTIMENT_WINDOW_DAYS),
  };
}

export function applyFundamentalShock(market: MarketState, news: NewsEvent, share: number): MarketState {
  if (share === 0) return market;
  const companies = market.companies.map((company) =>
    isCompanyTargeted(news.target, company) ? scaleEps(company, 1 + news.impact * share) : company,
  );
  return { ...market, companies };
}

export function findSector(sectors: Sector[], sectorId: string): Sector {
  const sector = sectors.find((candidate) => candidate.id === sectorId);
  if (!sector) throw new Error(`Unknown sector: ${sectorId}`);
  return sector;
}

export function findCompany(market: MarketState, companyId: string): Company | undefined {
  return market.companies.find((company) => company.id === companyId);
}

export function changeOverDays(history: PriceCandle[], currentValue: number, days: number): number {
  const reference = history.at(-1 - days)?.close ?? history[0]?.open;
  return reference ? currentValue / reference - 1 : 0;
}

export function priceChangeOverDays(company: Company, days: number): number {
  return changeOverDays(company.history, company.price, days);
}

export function dayChange(company: Company): number {
  return priceChangeOverDays(company, 1);
}

export function moodOf(sentiment: number): MarketMood {
  if (sentiment < MOOD_THRESHOLDS.bearishBelow) return 'BEARISH';
  if (sentiment > MOOD_THRESHOLDS.bullishAbove) return 'BULLISH';
  return 'NEUTRAL';
}

function createCompany(seed: CompanySeed, sector: Sector, rng: Rng): Company {
  const draft: Company = { ...seed, price: 0, history: [], lastEarnings: null, presetEarningsNoise: null };
  const deviation = rng.nextInRange(-INITIAL_PRICE_DEVIATION, INITIAL_PRICE_DEVIATION);
  return { ...draft, price: roundMoney(fairValue(draft, sector, INITIAL_PHASE) * (1 + deviation)) };
}

function moveCompanyTick(
  company: Company,
  market: MarketState,
  context: MarketTickContext,
  rng: Rng,
): Company {
  const sector = findSector(context.sectors, company.sectorId);
  const newsImpact = totalNewsImpactOn(company, sector, context.activeNews, context.nowTick);
  const price = nextTickPrice(
    { company, sector, phase: market.phase, interestRate: market.interestRate, newsImpact },
    rng,
  );
  const tick = { clock: context.clock, previousPrice: company.price, price, wick: randomWick(rng) };
  const history = appendTickToHistory(company.history, tick);
  return { ...company, price, history };
}

function scaleEps(company: Company, factor: number): Company {
  return { ...company, eps: roundMoney(Math.max(MIN_EPS, company.eps * factor)) };
}
