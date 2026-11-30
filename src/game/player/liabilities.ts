import { roundMoney } from '../math';
import { failure, success, type GameResult } from '../result';
import type { GameState } from '../types';

export function repayLiability(state: GameState, liabilityId: string): GameResult<GameState> {
  const liability = state.player.liabilities.find((candidate) => candidate.id === liabilityId);
  if (!liability) return failure('UNKNOWN_LIABILITY');
  if (liability.balance > state.player.cash) return failure('INSUFFICIENT_FUNDS');
  const player = {
    ...state.player,
    cash: roundMoney(state.player.cash - liability.balance),
    liabilities: state.player.liabilities.filter((candidate) => candidate.id !== liabilityId),
  };
  return success({ ...state, player });
}
