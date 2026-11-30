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
