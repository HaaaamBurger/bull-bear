import type { ActionCardType } from '../types';

export const STARTING_HAND_SIZE = 2;
export const MAX_HAND_SIZE = 4;
export const CARD_DRAW_INTERVAL_MONTHS = 3;
export const CARD_ID_PREFIX = 'card-';
export const NOTICE_HISTORY_LIMIT = 20;

export const CARD_WEIGHTS: Record<ActionCardType, number> = {
  ANALYST: 3,
  INSIDER: 2,
  HEDGE: 2,
  LEVERAGE: 2,
  FORECAST: 2,
};

export const ANALYST_ACCURACY = 0.75;

export const INSIDER_FINE_CHANCE = 0.25;
export const INSIDER_FINE = 2500;
export const INSIDER_POSITIVE_CHANCE = 0.5;
export const INSIDER_IMPACT = { min: 0.08, max: 0.15 } as const;
export const INSIDER_DELAY_DAYS = { min: 2, max: 5 } as const;
export const INSIDER_HALF_LIFE_DAYS = 4;
export const INSIDER_FUNDAMENTAL_SHARE = 0.5;
export const INSIDER_TEMPLATES = { positive: 'company-big-contract', negative: 'company-lawsuit' } as const;

export const HEDGE_DURATION_DAYS = 20;

export const LEVERAGE_DURATION_DAYS = 20;
export const LEVERAGE_INTEREST = 0.03;
export const LEVERAGE_AMOUNT = { min: 5000, max: 50000 } as const;
export const MARGIN_LOAN_NAME_KEY = 'margin-loan';
export const MARGIN_LOAN_ID_PREFIX = 'margin-';
