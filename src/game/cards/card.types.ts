import type { Rng } from '../random/rng';
import type { GameResult } from '../result';
import type { ActionCardType, CardOutcome, GameCatalog, GameState } from '../types';

export type CardContext = {
  state: GameState;
  catalog: GameCatalog;
  targetCompanyId: string | null;
  nowTick: number;
  rng: Rng;
};

export type CardPlay = {
  state: GameState;
  outcome: CardOutcome;
};

export type CardStrategy = {
  type: ActionCardType;
  requiresCompany: boolean;
  play: (context: CardContext) => GameResult<CardPlay>;
};
