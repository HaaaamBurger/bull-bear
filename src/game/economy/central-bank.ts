import {
  CENTRAL_BANK_INFLATION_TARGET,
  LARGE_RATE_GAP,
  MAX_INTEREST_RATE,
  MIN_INTEREST_RATE,
  NEUTRAL_INTEREST_RATE,
  RATE_DECISION_INTERVAL_MONTHS,
  RATE_RESPONSE_TO_INFLATION,
  RATE_STEP,
} from '../config';
import { positiveModulo } from '../math';

const RATE_PRECISION = 10_000;

const roundRate = (rate: number): number => Math.round(rate * RATE_PRECISION) / RATE_PRECISION;

export function targetInterestRate(inflationRate: number): number {
  const inflationGap = inflationRate - CENTRAL_BANK_INFLATION_TARGET;
  return NEUTRAL_INTEREST_RATE + RATE_RESPONSE_TO_INFLATION * inflationGap;
}

export function isRateDecisionMonth(closedMonth: number): boolean {
  return positiveModulo(closedMonth + 1, RATE_DECISION_INTERVAL_MONTHS) === 0;
}

function rateStepFor(gap: number): number {
  const size = Math.abs(gap);
  if (size < RATE_STEP.small) return 0;
  const step = size >= LARGE_RATE_GAP ? RATE_STEP.large : RATE_STEP.small;
  return Math.sign(gap) * step;
}

export function nextInterestRate(currentRate: number, inflationRate: number): number {
  const step = rateStepFor(targetInterestRate(inflationRate) - currentRate);
  return roundRate(Math.min(MAX_INTEREST_RATE, Math.max(MIN_INTEREST_RATE, currentRate + step)));
}
