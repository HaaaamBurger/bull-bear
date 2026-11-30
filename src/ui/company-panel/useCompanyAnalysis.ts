import { useMemo } from 'react';
import { analyzeCompany, findSector, type Company, type CompanyAnalysis } from '@/game';
import { useActiveGame, useCatalog } from '@/store/hooks';

export function useCompanyAnalysis(company: Company): CompanyAnalysis {
  const { month, day } = useActiveGame();
  const { sectors } = useCatalog();
  return useMemo(
    () => analyzeCompany(company, findSector(sectors, company.sectorId), { month, day, tickInDay: 0 }),
    [company, sectors, month, day],
  );
}
