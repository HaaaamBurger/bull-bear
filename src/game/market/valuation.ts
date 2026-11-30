import {
  DAYS_PER_MONTH,
  DEBT_SENSITIVITY,
  EARNINGS_DAY,
  EARNINGS_INTERVAL_MONTHS,
  FAST_EPS_GROWTH,
  GROWTH_PE_BONUS,
  HIGH_DIVIDEND_YIELD,
  NEUTRAL_INTEREST_RATE,
  PHASE_PE_MULTIPLIER,
  RATE_PE_FACTOR_LIMITS,
  RATE_PE_SENSITIVITY,
  VALUATION_THRESHOLDS,
} from '../config';
import { positiveModulo } from '../math';
import type { Company, GameClock, MarketPhase, Sector, Valuation } from '../types';

export type CompanyAnalysis = {
  priceToEarnings: number;
  normalPriceToEarnings: number;
  valuation: Valuation;
  annualDividend: number;
  dividendYield: number;
  marketCap: number;
  daysToEarnings: number;
  isHighDividend: boolean;
  isFastGrowth: boolean;
};

export function interestRateFactor(company: Company, interestRate: number): number {
  const rateGap = interestRate - NEUTRAL_INTEREST_RATE;
  const factor = 1 - RATE_PE_SENSITIVITY * DEBT_SENSITIVITY[company.debtLevel] * rateGap;
  return Math.min(RATE_PE_FACTOR_LIMITS.max, Math.max(RATE_PE_FACTOR_LIMITS.min, factor));
}

export function fairPriceToEarnings(
  company: Company,
  sector: Sector,
  phase: MarketPhase,
  interestRate = NEUTRAL_INTEREST_RATE,
): number {
  const cyclePriceToEarnings = sector.fairPE * PHASE_PE_MULTIPLIER[phase];
  const growthBonus = 1 + GROWTH_PE_BONUS * company.epsGrowth;
  return cyclePriceToEarnings * growthBonus * interestRateFactor(company, interestRate);
}

export function fairValue(
  company: Company,
  sector: Sector,
  phase: MarketPhase,
  interestRate = NEUTRAL_INTEREST_RATE,
): number {
  return company.eps * fairPriceToEarnings(company, sector, phase, interestRate);
}

export function annualDividend(company: Company): number {
  return company.eps * company.payoutRatio;
}

export function valuationOf(priceToEarnings: number, normalPriceToEarnings: number): Valuation {
  const ratio = priceToEarnings / normalPriceToEarnings;
  if (ratio < VALUATION_THRESHOLDS.cheapBelow) return 'CHEAP';
  if (ratio > VALUATION_THRESHOLDS.expensiveAbove) return 'EXPENSIVE';
  return 'FAIR';
}

export function daysToEarnings(company: Company, clock: GameClock): number {
  const monthsSinceReport = positiveModulo(
    clock.month - company.earningsMonthOffset,
    EARNINGS_INTERVAL_MONTHS,
  );
  const isReportStillAhead = monthsSinceReport === 0 && clock.day < EARNINGS_DAY;
  const monthsAhead = isReportStillAhead ? 0 : EARNINGS_INTERVAL_MONTHS - monthsSinceReport;
  return monthsAhead * DAYS_PER_MONTH + EARNINGS_DAY - clock.day;
}

export function analyzeCompany(company: Company, sector: Sector, clock: GameClock): CompanyAnalysis {
  const priceToEarnings = company.price / company.eps;
  const normalPriceToEarnings = fairPriceToEarnings(company, sector, 'STABLE');
  const dividend = annualDividend(company);
  const dividendYield = dividend / company.price;
  return {
    priceToEarnings,
    normalPriceToEarnings,
    valuation: valuationOf(priceToEarnings, normalPriceToEarnings),
    annualDividend: dividend,
    dividendYield,
    marketCap: company.price * company.sharesOutstanding,
    daysToEarnings: daysToEarnings(company, clock),
    isHighDividend: dividendYield >= HIGH_DIVIDEND_YIELD,
    isFastGrowth: company.epsGrowth >= FAST_EPS_GROWTH,
  };
}
