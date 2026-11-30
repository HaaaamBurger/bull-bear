import type { GameState, PlayerCards } from '../types';

export function updateCards(state: GameState, update: (cards: PlayerCards) => PlayerCards): GameState {
  return { ...state, player: { ...state.player, cards: update(state.player.cards) } };
}
