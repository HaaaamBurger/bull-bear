import { useMemo } from 'react';
import { dayChange } from '@/game';
import { INDEX_SELECTION_ID } from '@/shared/constants/selection';
import { t } from '@/shared/i18n';
import { formatIndexPoints, formatPrice } from '@/shared/format';
import { useActiveGame } from '@/store/hooks';
import { useIndexStats } from '../market-index/useIndexStats';

export type TickerItem = { id: string; label: string; value: string; change: number };

export function useTickerItems(): TickerItem[] {
  const { companies } = useActiveGame().market;
  const index = useIndexStats();
  return useMemo(
    () => [
      {
        id: INDEX_SELECTION_ID,
        label: t().INDEX_TEXTS.ticker,
        value: formatIndexPoints(index.value),
        change: index.dayChange,
      },
      ...companies.map((company) => ({
        id: company.id,
        label: company.ticker,
        value: formatPrice(company.price),
        change: dayChange(company),
      })),
    ],
    [companies, index.value, index.dayChange],
  );
}
