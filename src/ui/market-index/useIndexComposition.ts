import { useMemo } from 'react';
import { dayChange, indexWeights } from '@/game';
import { useActiveGame } from '@/store/hooks';

export type CompositionRow = {
  companyId: string;
  ticker: string;
  name: string;
  weight: number;
  dayChange: number;
};

export function useIndexComposition(): CompositionRow[] {
  const { companies } = useActiveGame().market;
  return useMemo(
    () =>
      indexWeights(companies).flatMap(({ companyId, weight }) => {
        const company = companies.find((candidate) => candidate.id === companyId);
        return company
          ? [{ companyId, ticker: company.ticker, name: company.name, weight, dayChange: dayChange(company) }]
          : [];
      }),
    [companies],
  );
}
