import { useMemo } from 'react';
import type { Company, Sector } from '@/game';
import { useActiveGame, useCatalog } from '@/store/hooks';

export type CompanyGroup = { sector: Sector; companies: Company[] };

export function useCompanyGroups(): CompanyGroup[] {
  const { market } = useActiveGame();
  const { sectors } = useCatalog();
  return useMemo(
    () =>
      sectors.map((sector) => ({
        sector,
        companies: market.companies.filter((company) => company.sectorId === sector.id),
      })),
    [sectors, market.companies],
  );
}
