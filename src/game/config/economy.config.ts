import type { MarketPhase } from '../types';

export const INITIAL_INFLATION_RATE = 0.04;
export const INITIAL_PRICE_LEVEL = 1;
export const INFLATION_TARGET_BY_PHASE: Record<MarketPhase, number> = {
  BOOM: 0.08,
  STABLE: 0.04,
  RECESSION: 0.025,
  CRASH: 0.015,
};
export const INFLATION_ADJUSTMENT_SPEED = 0.3;
export const INFLATION_NOISE = 0.004;
export const MIN_INFLATION_RATE = 0;
export const MAX_INFLATION_RATE = 0.15;

export const CAPITAL_GAINS_TAX_RATE = 0.18;
export const DIVIDEND_TAX_RATE = 0.1;

export const CENTRAL_BANK_INFLATION_TARGET = 0.04;
export const NEUTRAL_REAL_RATE = 0.01;
export const NEUTRAL_INTEREST_RATE = CENTRAL_BANK_INFLATION_TARGET + NEUTRAL_REAL_RATE;
export const RATE_RESPONSE_TO_INFLATION = 1.5;
export const RATE_DECISION_INTERVAL_MONTHS = 2;
export const RATE_STEP = { small: 0.0025, large: 0.005 } as const;
export const LARGE_RATE_GAP = 0.01;
export const MIN_INTEREST_RATE = 0.005;
export const MAX_INTEREST_RATE = 0.12;

export const RATE_INFLATION_EFFECT = 0.8;
export const RATE_PE_SENSITIVITY = 5;
export const RATE_PE_FACTOR_LIMITS = { min: 0.6, max: 1.4 } as const;

export const ECONOMY_NEWS_HALF_LIFE_DAYS = 8;
export const RATE_NEWS_IMPACT_PER_CHANGE = 8;
export const INFLATION_ALERT_ABOVE = 0.06;
export const INFLATION_COOLING_BELOW = 0.03;
export const INFLATION_NEWS_IMPACT = 0.02;
export const RATE_HIKE_TEMPLATE_ID = 'market-rate-hike';
export const RATE_CUT_TEMPLATE_ID = 'market-rate-cut';
export const INFLATION_HIGH_TEMPLATE_ID = 'market-inflation-high';
export const INFLATION_COOLING_TEMPLATE_ID = 'market-inflation-cooling';

export const CASH_INTEREST_SHARE = 0.5;
