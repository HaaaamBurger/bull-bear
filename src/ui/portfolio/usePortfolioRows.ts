import { useMemo } from 'react';
import { findInstrument, holdingDividend, type Company, type Holding } from '@/game';
import { sumBy } from '@/shared/lib/sum';
import { useActiveGame } from '@/store/hooks';
import { instrumentTicker } from '../shared/instruments';

export type PortfolioRow = {
  companyId: string;
  ticker: string;
  quantity: number;
  averagePrice: number;
  price: number;
  value: number;
  profit: number;
  profitRatio: number;
  monthlyDividend: number;
};

export type PortfolioTotals = { value: number; profit: number; monthlyDividend: number };

function toRow(holding: Holding, companies: Company[]): PortfolioRow | null {
  const instrument = findInstrument(companies, holding.companyId);
  if (!instrument) return null;
  const cost = holding.averagePrice * holding.quantity;
  const value = instrument.price * holding.quantity;
  return {
    companyId: instrument.id,
    ticker: instrumentTicker(instrument.id, companies),
    quantity: holding.quantity,
    averagePrice: holding.averagePrice,
    price: instrument.price,
    value,
    profit: value - cost,
    profitRatio: value / cost - 1,
    monthlyDividend: holdingDividend(holding, companies),
  };
}

export function usePortfolio(): { rows: PortfolioRow[]; totals: PortfolioTotals } {
  const { player, market } = useActiveGame();
  return useMemo(() => {
    const rows = player.holdings
      .map((holding) => toRow(holding, market.companies))
      .filter((row): row is PortfolioRow => row !== null)
      .sort((left, right) => right.value - left.value);
    const totals = {
      value: sumBy(rows, (row) => row.value),
      profit: sumBy(rows, (row) => row.profit),
      monthlyDividend: sumBy(rows, (row) => row.monthlyDividend),
    };
    return { rows, totals };
  }, [player.holdings, market.companies]);
}
