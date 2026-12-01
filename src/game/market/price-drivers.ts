import {
  MEAN_REVERSION_PER_MONTH,
  PHASE_MOMENTUM,
  PRICE_DRIVER_LIMIT,
  PRICE_DRIVER_MIN_EFFECT,
  PRICE_DRIVER_WINDOW_DAYS,
  TICKS_PER_DAY,
  TICKS_PER_MONTH,
} from '../config';
import { isCompanyTargeted, isNewsExpired, newsImpactAtTick, newsSensitivity } from '../news/impact';
import type { Company, MarketPhase, NewsEvent, Sector } from '../types';
import { changeOverDays } from './market';
import { fairValue } from './valuation';

export type PriceDriver =
  | { kind: 'NEWS'; news: NewsEvent; effect: number }
  | { kind: 'PHASE'; phase: MarketPhase; effect: number }
  | { kind: 'VALUATION'; effect: number }
  | { kind: 'NOISE'; effect: number };

export type PriceMoveExplanation = {
  change: number;
  days: number;
  drivers: PriceDriver[];
};

export type PriceMoveInput = {
  company: Company;
  sector: Sector;
  phase: MarketPhase;
  interestRate: number;
  newsHistory: NewsEvent[];
  nowTick: number;
};

const toPercent = (logChange: number): number => Math.exp(logChange) - 1;

// The price model is log-additive, so each driver's share of the move can be summed tick by tick;
// whatever the model's drift does not explain is the random part.
export function explainPriceMove(input: PriceMoveInput): PriceMoveExplanation {
  const { company } = input;
  const change = changeOverDays(company.history, company.price, PRICE_DRIVER_WINDOW_DAYS);
  const windowTicks = PRICE_DRIVER_WINDOW_DAYS * TICKS_PER_DAY;
  const explained = [
    ...newsDrivers(input, windowTicks),
    phaseDriver(input, windowTicks),
    valuationDriver(input, windowTicks),
  ];
  const explainedLog = explained.reduce((sum, driver) => sum + Math.log1p(driver.effect), 0);
  const noise: PriceDriver = { kind: 'NOISE', effect: toPercent(Math.log1p(change) - explainedLog) };
  return { change, days: PRICE_DRIVER_WINDOW_DAYS, drivers: strongestDrivers([...explained, noise]) };
}

function newsDrivers(input: PriceMoveInput, windowTicks: number): PriceDriver[] {
  const { company, sector, newsHistory, nowTick } = input;
  const firstTick = nowTick - windowTicks + 1;
  return newsHistory
    .filter((news) => news.publishedTick <= nowTick && !isNewsExpired(news, firstTick))
    .filter((news) => isCompanyTargeted(news.target, company))
    .map((news) => ({
      kind: 'NEWS' as const,
      news,
      effect: toPercent(
        cumulativeNewsImpact(news, firstTick, nowTick) * newsSensitivity(news.target, sector),
      ),
    }));
}

function cumulativeNewsImpact(news: NewsEvent, firstTick: number, lastTick: number): number {
  let total = 0;
  for (let tick = Math.max(firstTick, news.publishedTick); tick <= lastTick; tick += 1) {
    total += newsImpactAtTick(news, tick);
  }
  return total;
}

function phaseDriver({ phase, sector }: PriceMoveInput, windowTicks: number): PriceDriver {
  const logChange = ((PHASE_MOMENTUM[phase] * sector.phaseSensitivity) / TICKS_PER_MONTH) * windowTicks;
  return { kind: 'PHASE', phase, effect: toPercent(logChange) };
}

function valuationDriver(input: PriceMoveInput, windowTicks: number): PriceDriver {
  const { company, sector, phase, interestRate } = input;
  const fair = fairValue(company, sector, phase, interestRate);
  const logChange =
    ((MEAN_REVERSION_PER_MONTH * Math.log(fair / company.price)) / TICKS_PER_MONTH) * windowTicks;
  return { kind: 'VALUATION', effect: toPercent(logChange) };
}

function strongestDrivers(drivers: PriceDriver[]): PriceDriver[] {
  return drivers
    .filter((driver) => Math.abs(driver.effect) >= PRICE_DRIVER_MIN_EFFECT)
    .sort((left, right) => Math.abs(right.effect) - Math.abs(left.effect))
    .slice(0, PRICE_DRIVER_LIMIT);
}
