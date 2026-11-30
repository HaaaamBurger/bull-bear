import { roundMoney } from '../math';
import { netWorth } from '../player/finance';
import type { GameState, RunRecord } from '../types';
import { computeScore } from './score';

export type RunStats = {
  monthsPlayed: number;
  netWorth: number;
  maxDrawdown: number;
  indexReturn: number;
  score: number;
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

export function indexReturn(startValue: number, endValue: number): number {
  return startValue > 0 ? endValue / startValue - 1 : 0;
}

export function computeRunStats(state: GameState): RunStats {
  const worth = netWorth(state.player, state.market.companies);
  const drawdown = maxDrawdown([...state.run.netWorthHistory, worth]);
  return {
    monthsPlayed: state.month,
    netWorth: worth,
    maxDrawdown: drawdown,
    indexReturn: indexReturn(state.run.startIndexValue, state.market.index.value),
    score: computeScore({
      netWorth: worth,
      maxDrawdown: drawdown,
      monthsPlayed: state.month,
      isWon: state.status === 'WON',
    }),
  };
}
