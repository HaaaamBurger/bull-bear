import { DRAWDOWN_REFERENCE_FLOOR } from '../config';
import { roundMoney } from '../math';
import { goalProgress, netWorth, passiveIncome, totalExpenses } from '../player/finance';
import type { GameState, RunRecord } from '../types';
import { computeScoreBreakdown, type ScoreBreakdown } from './score';

export type RunStats = {
  monthsPlayed: number;
  netWorth: number;
  maxDrawdown: number;
  drawdownRatio: number;
  goalProgress: number;
  indexReturn: number;
  score: number;
  scoreBreakdown: ScoreBreakdown;
};

export function createRunRecord(state: Pick<GameState, 'player' | 'market'>): RunRecord {
  return {
    netWorthHistory: [netWorth(state.player, state.market.companies)],
    startIndexValue: state.market.index.value,
  };
}

export function recordMonthlyNetWorth(state: GameState): GameState {
  const worth = netWorth(state.player, state.market.companies);
  return { ...state, run: { ...state.run, netWorthHistory: [...state.run.netWorthHistory, worth] } };
}

export function maxDrawdown(history: readonly number[]): number {
  let peak = Number.NEGATIVE_INFINITY;
  let deepest = 0;
  history.forEach((worth) => {
    peak = Math.max(peak, worth);
    deepest = Math.max(deepest, peak - worth);
  });
  return roundMoney(deepest);
}

export function drawdownRatio(history: readonly number[]): number {
  const peak = Math.max(DRAWDOWN_REFERENCE_FLOOR, ...history);
  return maxDrawdown(history) / peak;
}

export function indexReturn(startValue: number, endValue: number): number {
  return startValue > 0 ? endValue / startValue - 1 : 0;
}

export function computeRunStats(state: GameState): RunStats {
  const { player, market } = state;
  const worth = netWorth(player, market.companies);
  const history = [...state.run.netWorthHistory, worth];
  const progress = goalProgress(passiveIncome(player, market.companies), totalExpenses(player));
  const ratio = drawdownRatio(history);
  const breakdown = computeScoreBreakdown({
    goalProgress: progress,
    drawdownRatio: ratio,
    monthsPlayed: state.month,
    isWon: state.status === 'WON',
  });
  return {
    monthsPlayed: state.month,
    netWorth: worth,
    maxDrawdown: maxDrawdown(history),
    drawdownRatio: ratio,
    goalProgress: progress,
    indexReturn: indexReturn(state.run.startIndexValue, market.index.value),
    score: breakdown.total,
    scoreBreakdown: breakdown,
  };
}
