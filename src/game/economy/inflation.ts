import {
  INFLATION_ADJUSTMENT_SPEED,
  INFLATION_NOISE,
  INFLATION_TARGET_BY_PHASE,
  INITIAL_INFLATION_RATE,
  INITIAL_PRICE_LEVEL,
  MAX_INFLATION_RATE,
  MIN_INFLATION_RATE,
  MONTHS_PER_YEAR,
  NEUTRAL_INTEREST_RATE,
  RATE_INFLATION_EFFECT,
} from '../config';
import { roundMoney } from '../math';
import type { Rng } from '../random/rng';
import type { EconomyState, Expense, GameState, MarketPhase, PlayerState } from '../types';

export function createEconomy(): EconomyState {
  return { inflationRate: INITIAL_INFLATION_RATE, priceLevel: INITIAL_PRICE_LEVEL };
}

export function monthlyInflationFactor(annualRate: number): number {
  return (1 + annualRate) ** (1 / MONTHS_PER_YEAR);
}

export function inflationPullFor(phase: MarketPhase, interestRate: number): number {
  return INFLATION_TARGET_BY_PHASE[phase] - RATE_INFLATION_EFFECT * (interestRate - NEUTRAL_INTEREST_RATE);
}

export function nextInflationRate(
  current: number,
  phase: MarketPhase,
  rng: Rng,
  interestRate = NEUTRAL_INTEREST_RATE,
): number {
  const drift = (inflationPullFor(phase, interestRate) - current) * INFLATION_ADJUSTMENT_SPEED;
  const noise = rng.nextNormal() * INFLATION_NOISE;
  return Math.min(MAX_INFLATION_RATE, Math.max(MIN_INFLATION_RATE, current + drift + noise));
}

export function applyMonthlyInflation(state: GameState, rng: Rng): GameState {
  const { phase, interestRate } = state.market;
  const inflationRate = nextInflationRate(state.economy.inflationRate, phase, rng, interestRate);
  const factor = monthlyInflationFactor(inflationRate);
  return {
    ...state,
    economy: { inflationRate, priceLevel: state.economy.priceLevel * factor },
    player: inflateExpenses(state.player, factor),
  };
}

function inflateExpenses(player: PlayerState, factor: number): PlayerState {
  return { ...player, expenses: player.expenses.map((expense) => inflateExpense(expense, factor)) };
}

function inflateExpense(expense: Expense, factor: number): Expense {
  return { ...expense, amount: roundMoney(expense.amount * factor) };
}
