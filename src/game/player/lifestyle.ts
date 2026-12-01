import { LIFESTYLE_EXPENSE_EVENT_WEIGHT, LIFESTYLE_EXPENSE_MULTIPLIER } from '../config';
import { roundMoney, sumBy } from '../math';
import { success, type GameResult } from '../result';
import type { GameState, LifeEvent, Lifestyle, PlayerState } from '../types';

export function baseLivingExpenses(player: PlayerState): number {
  return sumBy(player.expenses, (expense) => expense.amount);
}

export function livingExpenses(player: PlayerState): number {
  return roundMoney(baseLivingExpenses(player) * LIFESTYLE_EXPENSE_MULTIPLIER[player.lifestyle]);
}

export function lifestyleAdjustment(player: PlayerState): number {
  return roundMoney(livingExpenses(player) - baseLivingExpenses(player));
}

// Skimping on upkeep makes breakdowns and bills more likely; a comfortable life absorbs them.
export function lifeEventWeight(event: LifeEvent, lifestyle: Lifestyle): number {
  return event.type === 'EXPENSE' ? event.weight * LIFESTYLE_EXPENSE_EVENT_WEIGHT[lifestyle] : event.weight;
}

export function changeLifestyle(state: GameState, lifestyle: Lifestyle): GameResult<GameState> {
  return success({ ...state, player: { ...state.player, lifestyle } });
}
