import { INDEX_SELECTION_ID } from '@/shared/constants/selection';
import { useGameStore } from '@/store/game.store';
import { selectSelectedCompany } from '@/store/selectors';

export type CardTarget = { companyId: string; ticker: string } | null;

export function useCardTarget(): CardTarget {
  const company = useGameStore(selectSelectedCompany);
  const selectedId = useGameStore((state) => state.selectedCompanyId);
  if (!company || selectedId === INDEX_SELECTION_ID) return null;
  return { companyId: company.id, ticker: company.ticker };
}
