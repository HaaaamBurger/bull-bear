import { absoluteTick } from '../clock';
import { createRng } from '../random/rng';
import { failure, success, type GameResult } from '../result';
import type { GameCatalog, GameState } from '../types';
import type { CardPlay } from './card.types';
import { updateCards } from './card-state';
import { strategyFor } from './card-strategies';

export type PlayCardInput = {
  cardId: string;
  targetCompanyId: string | null;
};

export function playCard(state: GameState, catalog: GameCatalog, input: PlayCardInput): GameResult<CardPlay> {
  const card = state.player.cards.hand.find((candidate) => candidate.id === input.cardId);
  if (!card) return failure('UNKNOWN_CARD');
  const strategy = strategyFor(card.type);
  if (strategy.requiresCompany && !input.targetCompanyId) return failure('TARGET_REQUIRED');
  const rng = createRng(state.rngState);
  const withoutCard = updateCards(state, (cards) => ({
    ...cards,
    hand: cards.hand.filter((candidate) => candidate.id !== card.id),
  }));
  const context = {
    state: withoutCard,
    catalog,
    targetCompanyId: input.targetCompanyId,
    nowTick: absoluteTick(state),
    rng,
  };
  const result = strategy.play(context);
  if (!result.ok) return result;
  return success({ ...result.value, state: { ...result.value.state, rngState: rng.getState() } });
}
