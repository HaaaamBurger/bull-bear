import { useMemo } from 'react';
import { DEFAULT_CATALOG } from '@/data';
import { computeFinancialSummary, type FinancialSummary, type GameState } from '@/game';
import { useGameStore } from './game.store';
import { selectGame } from './selectors';

export function useActiveGame(): GameState {
  const game = useGameStore(selectGame);
  if (!game) throw new Error('useActiveGame must be used inside an active game.');
  return game;
}

export function useFinancialSummary(): FinancialSummary {
  const { player, market } = useActiveGame();
  return useMemo(() => computeFinancialSummary(player, market.companies), [player, market.companies]);
}

export function useCatalog() {
  return DEFAULT_CATALOG;
}
