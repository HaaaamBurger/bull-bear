import { useMemo } from 'react';
import { findInstrument, isIndexFund, type Company, type Instrument } from '@/game';
import { t } from '@/shared/i18n';
import { useActiveGame } from '@/store/hooks';

export type TradableInstrument = Instrument & { ticker: string };

export function instrumentTicker(instrumentId: string, companies: Company[]): string {
  if (isIndexFund(instrumentId)) return t().INDEX_TEXTS.ticker;
  return companies.find((company) => company.id === instrumentId)?.ticker ?? instrumentId;
}

export function useInstrument(instrumentId: string | null): TradableInstrument | null {
  const { companies } = useActiveGame().market;
  return useMemo(() => {
    if (!instrumentId) return null;
    const instrument = findInstrument(companies, instrumentId);
    return instrument ? { ...instrument, ticker: instrumentTicker(instrumentId, companies) } : null;
  }, [companies, instrumentId]);
}
