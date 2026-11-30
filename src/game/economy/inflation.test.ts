import { describe, expect, it } from 'vitest';
import { INFLATION_TARGET_BY_PHASE, MAX_INFLATION_RATE, MONTHS_PER_YEAR } from '../config';
import { createRng, type Rng } from '../random/rng';
import { buildGame, buildPlayer } from '../testing/fixtures';
import { applyMonthlyInflation, monthlyInflationFactor, nextInflationRate } from './inflation';

const NO_NOISE_RNG: Rng = { ...createRng(1), nextNormal: () => 0 };

describe('inflation', () => {
  it('compounds the monthly factor back into the annual rate', () => {
    expect(monthlyInflationFactor(0.12) ** MONTHS_PER_YEAR).toBeCloseTo(1.12);
  });

  it('drifts the rate towards the target of the market phase', () => {
    const rate = nextInflationRate(0.02, 'BOOM', NO_NOISE_RNG);
    expect(rate).toBeGreaterThan(0.02);
    expect(rate).toBeLessThan(INFLATION_TARGET_BY_PHASE.BOOM);
  });

  it('keeps the rate within bounds', () => {
    const shockRng: Rng = { ...NO_NOISE_RNG, nextNormal: () => 1000 };
    expect(nextInflationRate(0.05, 'STABLE', shockRng)).toBe(MAX_INFLATION_RATE);
  });

  it('raises living expenses and the price level but not loan payments', () => {
    const player = buildPlayer();
    const state = buildGame({ player, economy: { inflationRate: 0.12, priceLevel: 1 } });
    const inflated = applyMonthlyInflation(state, NO_NOISE_RNG);
    expect(inflated.economy.priceLevel).toBeGreaterThan(1);
    expect(inflated.player.expenses[0]?.amount).toBeGreaterThan(player.expenses[0]!.amount);
    expect(inflated.player.liabilities).toEqual(player.liabilities);
  });
});
