import { useMemo } from 'react';
import { computeRunStats, type ClosedTrade, type Company, type RunStats } from '@/game';
import { useActiveGame, useFinancialSummary } from '@/store/hooks';
import { instrumentTicker } from '../shared/instruments';

export type TradeHighlight = { ticker: string; profit: number };

export type GameOverStats = {
  run: RunStats;
  passiveIncome: number;
  bestTrade: TradeHighlight | null;
  worstTrade: TradeHighlight | null;
};

function toHighlight(trade: ClosedTrade | undefined, companies: Company[]): TradeHighlight | null {
  if (!trade) return null;
  const ticker = instrumentTicker(trade.companyId, companies);
  return { ticker, profit: trade.profit };
}

export function useGameOverStats(): GameOverStats {
  const game = useActiveGame();
  const { passiveIncome } = useFinancialSummary();
  return useMemo(() => {
    const sorted = [...game.player.closedTrades].sort((left, right) => right.profit - left.profit);
    return {
      run: computeRunStats(game),
      passiveIncome,
      bestTrade: toHighlight(sorted[0], game.market.companies),
      worstTrade: toHighlight(sorted.at(-1), game.market.companies),
    };
  }, [game, passiveIncome]);
}
