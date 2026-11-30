import { useMemo } from 'react';
import { findHolding, holdingDividend, holdingValue } from '@/game';
import { useActiveGame } from '@/store/hooks';

export type CompanyPosition = {
  quantity: number;
  averagePrice: number;
  value: number;
  unrealizedProfit: number;
  monthlyDividend: number;
};

export function useInstrumentPosition(instrumentId: string): CompanyPosition | null {
  const { player, market } = useActiveGame();
  return useMemo(() => {
    const holding = findHolding(player, instrumentId);
    if (!holding) return null;
    const value = holdingValue(holding, market.companies);
    return {
      quantity: holding.quantity,
      averagePrice: holding.averagePrice,
      value,
      unrealizedProfit: value - holding.averagePrice * holding.quantity,
      monthlyDividend: holdingDividend(holding, market.companies),
    };
  }, [player, market.companies, instrumentId]);
}
