import { useCallback } from 'react';
import { findHolding, type Company } from '@/game';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import {
  useFreshEarningsTones,
  useFreshNewsCompanyIds,
  useHighlightedCompanyIds,
} from '../shared/useNewsTargets';
import type { CompanyRowFlags } from './CompanyRow';

export function useCompanyRowFlags(): (company: Company) => CompanyRowFlags {
  const { player } = useActiveGame();
  const selectedCompanyId = useGameStore((state) => state.selectedCompanyId);
  const freshIds = useFreshNewsCompanyIds();
  const highlightedIds = useHighlightedCompanyIds();
  const earningsTones = useFreshEarningsTones();

  return useCallback(
    (company: Company) => ({
      isSelected: company.id === selectedCompanyId,
      isHighlighted: highlightedIds.has(company.id),
      isInFreshNews: freshIds.has(company.id),
      freshEarningsTone: earningsTones.get(company.id) ?? null,
      ownedQuantity: findHolding(player, company.id)?.quantity ?? 0,
    }),
    [player, selectedCompanyId, freshIds, highlightedIds, earningsTones],
  );
}
