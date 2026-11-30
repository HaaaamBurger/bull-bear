import type { MarketPhase } from '../types';

export const EARNINGS_DAY = 10;
export const EARNINGS_INTERVAL_MONTHS = 3;
export const QUARTERS_PER_YEAR = 4;
export const MIN_EPS = 0.1;
export const EPS_GROWTH_LIMITS = { min: -0.2, max: 0.4 } as const;
export const EARNINGS_SURPRISE_VOLATILITY = 0.04;
export const SURPRISE_PRICE_IMPACT = 1.5;
export const GROWTH_ADAPTATION = 0.3;
export const EARNINGS_HALF_LIFE_DAYS = 3;
export const EARNINGS_TEMPLATE_ID = 'earnings';

export const PHASE_EARNINGS_EFFECT: Record<MarketPhase, number> = {
  BOOM: 0.03,
  STABLE: 0,
  RECESSION: -0.05,
  CRASH: -0.1,
};
