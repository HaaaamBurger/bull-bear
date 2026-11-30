import { roundMoney } from '../math';
import { failure, success, type GameResult } from '../result';
import type { GameState, LifeEventChoice, LifeEventEffect, PlayerState } from '../types';

export function requiredCash(choice: LifeEventChoice): number {
  return choice.effects.reduce((sum, effect) => sum + cashCostOf(effect), 0);
}

export function canAffordChoice(choice: LifeEventChoice, isOptional: boolean, cash: number): boolean {
  return !isOptional || requiredCash(choice) <= cash;
}

export function isOptionalEvent(choices: LifeEventChoice[]): boolean {
  return choices.length > 1;
}

export function resolveLifeEvent(state: GameState, choiceId: string): GameResult<GameState> {
  const event = state.pendingLifeEvent;
  if (!event) return failure('NO_PENDING_EVENT');
  const choice = event.choices.find((candidate) => candidate.id === choiceId);
  if (!choice) return failure('UNKNOWN_CHOICE');
  if (!canAffordChoice(choice, isOptionalEvent(event.choices), state.player.cash)) {
    return failure('INSUFFICIENT_FUNDS');
  }
  const player = choice.effects.reduce(
    (current, effect) => applyEffect(current, effect, state.month),
    state.player,
  );
  return success({ ...state, player, pendingLifeEvent: null });
}

function cashCostOf(effect: LifeEventEffect): number {
  return effect.kind === 'CASH' && effect.amount < 0 ? -effect.amount : 0;
}

function applyEffect(player: PlayerState, effect: LifeEventEffect, month: number): PlayerState {
  switch (effect.kind) {
    case 'CASH':
      return { ...player, cash: roundMoney(player.cash + effect.amount) };
    case 'SALARY':
      return { ...player, salary: Math.max(0, player.salary + effect.amount) };
    case 'ADD_EXPENSE':
      return { ...player, expenses: [...player.expenses, uniqueById(effect.expense, month)] };
    case 'ADD_ASSET':
      return { ...player, otherAssets: [...player.otherAssets, uniqueById(effect.asset, month)] };
    case 'ADD_LIABILITY':
      return { ...player, liabilities: [...player.liabilities, uniqueById(effect.liability, month)] };
  }
}

function uniqueById<T extends { id: string }>(entry: T, month: number): T {
  return { ...entry, id: `${entry.id}-${month}` };
}
