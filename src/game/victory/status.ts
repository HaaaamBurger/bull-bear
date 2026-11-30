import { BANKRUPTCY_NEGATIVE_CASH_MONTHS, TARGET_NET_WORTH } from '../config';
import { netWorth } from '../player/finance';
import type { Company, GameStatus, PlayerState } from '../types';

export function isGoalReached(player: PlayerState, companies: Company[]): boolean {
  return netWorth(player, companies) >= TARGET_NET_WORTH;
}

export function isBankrupt(player: PlayerState): boolean {
  return player.monthsWithNegativeCash >= BANKRUPTCY_NEGATIVE_CASH_MONTHS;
}

export function trackNegativeCash(player: PlayerState): PlayerState {
  const monthsWithNegativeCash = player.cash < 0 ? player.monthsWithNegativeCash + 1 : 0;
  return { ...player, monthsWithNegativeCash };
}

export function evaluateStatus(player: PlayerState, companies: Company[]): GameStatus {
  if (isGoalReached(player, companies)) return 'WON';
  if (isBankrupt(player)) return 'LOST';
  return 'PLAYING';
}
