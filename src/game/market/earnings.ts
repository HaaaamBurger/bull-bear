import {
  EARNINGS_DAY,
  EARNINGS_HALF_LIFE_DAYS,
  EARNINGS_INTERVAL_MONTHS,
  EARNINGS_SURPRISE_VOLATILITY,
  EARNINGS_TEMPLATE_ID,
  EPS_GROWTH_LIMITS,
  DEBT_SENSITIVITY,
  GROWTH_ADAPTATION,
  MIN_EPS,
  NEWS_ID_PREFIX,
  PHASE_EARNINGS_EFFECT,
  QUARTERS_PER_YEAR,
  SURPRISE_PRICE_IMPACT,
} from '../config';
import { isFirstTickOfDay } from '../clock';
import { positiveModulo, roundMoney } from '../math';
import type { Rng } from '../random/rng';
import type { Company, GameClock, MarketPhase, NewsEvent, NewsTone, Sector } from '../types';

const INLINE_SURPRISE = 0.01;

export type EarningsOutcome = {
  company: Company;
  surprise: number;
};

export type EarningsInput = {
  company: Company;
  sector: Sector;
  phase: MarketPhase;
  month: number;
};

export type EarningsNewsInput = {
  outcome: EarningsOutcome;
  clock: GameClock;
  nowTick: number;
  sequence: number;
};

export function isEarningsDue(company: Company, clock: GameClock): boolean {
  const isReportMonth =
    positiveModulo(clock.month - company.earningsMonthOffset, EARNINGS_INTERVAL_MONTHS) === 0;
  return isReportMonth && clock.day === EARNINGS_DAY && isFirstTickOfDay(clock);
}

export function reportEarnings({ company, sector, phase, month }: EarningsInput, rng: Rng): EarningsOutcome {
  const expectedGrowth = company.epsGrowth / QUARTERS_PER_YEAR;
  const cycleEffect =
    PHASE_EARNINGS_EFFECT[phase] * DEBT_SENSITIVITY[company.debtLevel] * sector.phaseSensitivity;
  const noise = company.presetEarningsNoise ?? rng.nextNormal();
  const actualGrowth = expectedGrowth + cycleEffect + noise * EARNINGS_SURPRISE_VOLATILITY;
  const expectedEps = roundMoney(company.eps * (1 + expectedGrowth));
  const eps = roundMoney(Math.max(MIN_EPS, company.eps * (1 + actualGrowth)));
  const surprise = actualGrowth - expectedGrowth;
  const epsGrowth = clampGrowth(company.epsGrowth + surprise * GROWTH_ADAPTATION);
  return {
    company: {
      ...company,
      eps,
      epsGrowth,
      lastEarnings: { month, eps, expectedEps },
      presetEarningsNoise: null,
    },
    surprise,
  };
}

export function buildEarningsNews({ outcome, clock, nowTick, sequence }: EarningsNewsInput): NewsEvent {
  const { company, surprise } = outcome;
  const tone = toneOfSurprise(surprise);
  return {
    id: `${NEWS_ID_PREFIX}${sequence}`,
    templateId: EARNINGS_TEMPLATE_ID,
    tone,
    target: { kind: 'COMPANY', companyId: company.id },
    impact: surprise * SURPRISE_PRICE_IMPACT,
    halfLifeDays: EARNINGS_HALF_LIFE_DAYS,
    publishedMonth: clock.month,
    publishedDay: clock.day,
    publishedTick: nowTick,
    earnings: { eps: company.eps, expectedEps: company.lastEarnings?.expectedEps ?? company.eps },
  };
}

function toneOfSurprise(surprise: number): NewsTone {
  if (surprise > INLINE_SURPRISE) return 'POSITIVE';
  if (surprise < -INLINE_SURPRISE) return 'NEGATIVE';
  return 'NEUTRAL';
}

function clampGrowth(growth: number): number {
  return Math.min(EPS_GROWTH_LIMITS.max, Math.max(EPS_GROWTH_LIMITS.min, growth));
}
