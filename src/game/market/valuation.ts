import {
  DAYS_PER_MONTH,
  EARNINGS_DAY,
  EARNINGS_INTERVAL_MONTHS,
  FAST_EPS_GROWTH,
  GROWTH_PE_BONUS,
  HIGH_DIVIDEND_YIELD,
  PHASE_PE_MULTIPLIER,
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

export function fairPriceToEarnings(company: Company, sector: Sector, phase: MarketPhase): number {
  return sector.fairPE * PHASE_PE_MULTIPLIER[phase] * (1 + GROWTH_PE_BONUS * company.epsGrowth);
}

export function fairValue(company: Company, sector: Sector, phase: MarketPhase): number {
  return company.eps * fairPriceToEarnings(company, sector, phase);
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
