import type { Company, GameState } from '@/game';
import { INDEX_SELECTION_ID } from '@/shared/constants/selection';
import type { GameStore } from './game.store';

export const selectGame = (state: GameStore): GameState | null => state.game;

export const selectSelectedCompany = (state: GameStore): Company | null =>
  state.game?.market.companies.find((company) => company.id === state.selectedCompanyId) ?? null;

export const selectHighlightedNews = (state: GameStore) =>
  state.game?.news.history.find((news) => news.id === state.highlightedNewsId) ?? null;

export const selectIsIndexSelected = (state: GameStore): boolean =>
  state.selectedCompanyId === INDEX_SELECTION_ID;
