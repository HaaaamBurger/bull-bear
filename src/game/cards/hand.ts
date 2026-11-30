import {
  CARD_DRAW_INTERVAL_MONTHS,
  CARD_ID_PREFIX,
  CARD_WEIGHTS,
  MAX_HAND_SIZE,
  NOTICE_HISTORY_LIMIT,
} from '../config';
import { positiveModulo } from '../math';
import type { Rng } from '../random/rng';
import type { ActionCardType, GameNotice, GameState } from '../types';
import { updateCards } from './card-state';

const CARD_TYPES = Object.keys(CARD_WEIGHTS) as ActionCardType[];
const NOTICE_ID_PREFIX = 'notice-';

export function drawCard(state: GameState, rng: Rng): GameState {
  if (state.player.cards.hand.length >= MAX_HAND_SIZE) return state;
  const type = rng.pickWeighted(CARD_TYPES, (candidate) => CARD_WEIGHTS[candidate]);
  const card = { id: `${CARD_ID_PREFIX}${state.nextCardSequence}`, type };
  const withCard = updateCards(state, (cards) => ({ ...cards, hand: [...cards.hand, card] }));
  return { ...withCard, nextCardSequence: state.nextCardSequence + 1 };
}

export function drawCards(state: GameState, count: number, rng: Rng): GameState {
  return Array.from({ length: count }).reduce<GameState>((current) => drawCard(current, rng), state);
}

export function isCardPayday(closedMonth: number): boolean {
  return positiveModulo(closedMonth + 1, CARD_DRAW_INTERVAL_MONTHS) === 0;
}

export function drawPaydayCard(state: GameState, closedMonth: number, rng: Rng): GameState {
  if (!isCardPayday(closedMonth)) return state;
  const drawn = drawCard(state, rng);
  const card = drawn.player.cards.hand.at(-1);
  if (drawn === state || !card) return state;
  return addNotice(drawn, { id: `${NOTICE_ID_PREFIX}${card.id}`, kind: 'CARD_DRAWN', cardType: card.type });
}

export function addNotice(state: GameState, notice: GameNotice): GameState {
  return { ...state, notices: [...state.notices, notice].slice(-NOTICE_HISTORY_LIMIT) };
}
