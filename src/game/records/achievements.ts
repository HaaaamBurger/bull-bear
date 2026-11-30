import { DIVERSIFIED_HOLDINGS, FAST_WIN_MONTHS, MASTER_SCORE } from '../config';
import { passiveIncome, totalExpenses } from '../player/finance';
import type { GameState } from '../types';
import type { RunStats } from './run-stats';

export const ACHIEVEMENT_IDS = [
  'FIRST_WIN',
  'FAST_WIN',
  'DEBT_FREE',
  'PASSIVE_COVERS_EXPENSES',
  'BOARD_MEMBER',
  'DIVERSIFIED',
  'DAILY_FINISHER',
  'MASTER_SCORE',
] as const;

export type AchievementId = (typeof ACHIEVEMENT_IDS)[number];

type AchievementCheck = (state: GameState, stats: RunStats) => boolean;

const isWon = (state: GameState): boolean => state.status === 'WON';

const ACHIEVEMENT_CHECKS: Record<AchievementId, AchievementCheck> = {
  FIRST_WIN: (state) => isWon(state),
  FAST_WIN: (state, stats) => isWon(state) && stats.monthsPlayed <= FAST_WIN_MONTHS,
  DEBT_FREE: (state) => isWon(state) && state.player.liabilities.length === 0,
  PASSIVE_COVERS_EXPENSES: (state) =>
    passiveIncome(state.player, state.market.companies) >= totalExpenses(state.player),
  BOARD_MEMBER: (state) => state.player.boardDecisions.length > 0,
  DIVERSIFIED: (state) => state.player.holdings.length >= DIVERSIFIED_HOLDINGS,
  DAILY_FINISHER: (state) => state.challenge !== null,
  MASTER_SCORE: (_state, stats) => stats.score >= MASTER_SCORE,
};

export function earnedAchievements(state: GameState, stats: RunStats): AchievementId[] {
  return ACHIEVEMENT_IDS.filter((id) => ACHIEVEMENT_CHECKS[id](state, stats));
}
