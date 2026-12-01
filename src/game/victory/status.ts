import { BANKRUPTCY_NEGATIVE_CASH_MONTHS, MARGIN_LOAN_ID_PREFIX } from '../config';
import { hasLeftRatRace } from '../player/finance';
import type { Company, GameStatus, PlayerState } from '../types';

// A margin loan has no monthly payment, so borrowed dividends would fake an exit from the rat race.
export function isGoalReached(player: PlayerState, companies: Company[]): boolean {
  return !hasMarginLoan(player) && hasLeftRatRace(player, companies);
}

export function hasMarginLoan(player: PlayerState): boolean {
  return player.liabilities.some((liability) => liability.id.startsWith(MARGIN_LOAN_ID_PREFIX));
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
