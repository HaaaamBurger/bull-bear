import { describe, expect, it } from 'vitest';
import {
  CENTRAL_BANK_INFLATION_TARGET,
  MAX_INTEREST_RATE,
  NEUTRAL_INTEREST_RATE,
  RATE_DECISION_INTERVAL_MONTHS,
  RATE_STEP,
} from '../config';
import { isRateDecisionMonth, nextInterestRate, targetInterestRate } from './central-bank';

describe('central bank', () => {
  it('aims at the neutral rate when inflation is on target', () => {
    expect(targetInterestRate(CENTRAL_BANK_INFLATION_TARGET)).toBeCloseTo(NEUTRAL_INTEREST_RATE);
  });

  it('hikes by a large step when inflation is far above target', () => {
    expect(nextInterestRate(NEUTRAL_INTEREST_RATE, 0.08)).toBeCloseTo(
      NEUTRAL_INTEREST_RATE + RATE_STEP.large,
    );
  });

  it('cuts by a small step when inflation is slightly below target', () => {
    const inflation = CENTRAL_BANK_INFLATION_TARGET - 0.003;
    expect(nextInterestRate(NEUTRAL_INTEREST_RATE, inflation)).toBeCloseTo(
      NEUTRAL_INTEREST_RATE - RATE_STEP.small,
    );
  });

  it('holds when the gap is tiny', () => {
    expect(nextInterestRate(NEUTRAL_INTEREST_RATE, CENTRAL_BANK_INFLATION_TARGET + 0.001)).toBe(
      NEUTRAL_INTEREST_RATE,
    );
  });

  it('never goes above the maximum', () => {
    expect(nextInterestRate(MAX_INTEREST_RATE, 0.15)).toBe(MAX_INTEREST_RATE);
  });

  it('decides once per interval', () => {
    const decisions = [0, 1, 2, 3, 4, 5].filter(isRateDecisionMonth);
    expect(decisions).toHaveLength(6 / RATE_DECISION_INTERVAL_MONTHS);
  });
});
