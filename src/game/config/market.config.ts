import type { DebtLevel, MarketPhase } from '../types';

export const MIN_PRICE = 1;
export const TICKS_PER_DAY = 30;
export const DAYS_PER_MONTH = 20;
export const TICKS_PER_MONTH = TICKS_PER_DAY * DAYS_PER_MONTH;
export const HISTORY_MONTHS = 12;
export const MAX_HISTORY_CANDLES = 1200;
export const INTRADAY_WICK_SPREAD = 0.002;

export const INITIAL_PHASE: MarketPhase = 'STABLE';
export const INITIAL_PRICE_DEVIATION = 0.2;

export const MEAN_REVERSION_PER_MONTH = 0.2;
export const GROWTH_PE_BONUS = 1.5;

export const PHASE_PE_MULTIPLIER: Record<MarketPhase, number> = {
  BOOM: 1.2,
  STABLE: 1,
  RECESSION: 0.82,
  CRASH: 0.65,
};

export const PHASE_MOMENTUM: Record<MarketPhase, number> = {
  BOOM: 0.01,
  STABLE: 0.002,
  RECESSION: -0.01,
  CRASH: -0.04,
};

export const PHASE_VOLATILITY_MULTIPLIER: Record<MarketPhase, number> = {
  BOOM: 1,
  STABLE: 0.8,
  RECESSION: 1.3,
  CRASH: 2,
};

export const PHASE_TRANSITIONS: Record<MarketPhase, Record<MarketPhase, number>> = {
  BOOM: { BOOM: 0.8, STABLE: 0.14, RECESSION: 0.04, CRASH: 0.02 },
  STABLE: { BOOM: 0.1, STABLE: 0.8, RECESSION: 0.08, CRASH: 0.02 },
  RECESSION: { BOOM: 0.02, STABLE: 0.18, RECESSION: 0.72, CRASH: 0.08 },
  CRASH: { BOOM: 0.05, STABLE: 0.15, RECESSION: 0.5, CRASH: 0.3 },
};

export const SENTIMENT_WINDOW_DAYS = 5;
export const INDEX_BASE_VALUE = 1000;
export const INDEX_WICK = 0;
export const MOOD_THRESHOLDS = {
  bearishBelow: -0.02,
  bullishAbove: 0.02,
} as const;

export const VALUATION_THRESHOLDS = {
  cheapBelow: 0.85,
  expensiveAbove: 1.15,
} as const;

export const HIGH_DIVIDEND_YIELD = 0.07;
export const FAST_EPS_GROWTH = 0.15;

export const DEBT_SENSITIVITY: Record<DebtLevel, number> = {
  LOW: 0.6,
  MEDIUM: 1,
  HIGH: 1.6,
};

export const TRADE_COMMISSION_RATE = 0.004;
export const MIN_TRADE_COMMISSION = 1;
export const MONTHS_PER_YEAR = 12;

export const INDEX_FUND_ID = 'market-index';
export const INDEX_FUND_UNITS = 2_500_000_000;

export const DAILY_TURNOVER = 0.004;
export const PRICE_IMPACT_COEFFICIENT = 0.02;
export const MAX_PRICE_IMPACT = 0.5;

export const PRICE_DRIVER_WINDOW_DAYS = 5;
export const PRICE_DRIVER_LIMIT = 3;
export const PRICE_DRIVER_MIN_EFFECT = 0.002;
