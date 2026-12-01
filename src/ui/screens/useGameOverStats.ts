import { useMemo } from 'react';
import {
  computeRunStats,
  runInsights,
  type ClosedTrade,
  type Company,
  type FinancialSummary,
  type RunInsightId,
  type RunStats,
} from '@/game';
import { useActiveGame, useFinancialSummary } from '@/store/hooks';
import { instrumentTicker } from '../shared/instruments';

export type TradeHighlight = { ticker: string; profit: number };

export type GameOverStats = {
  run: RunStats;
  summary: FinancialSummary;
  netWorthHistory: number[];
  insights: RunInsightId[];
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
  const summary = useFinancialSummary();
  return useMemo(() => {
    const sorted = [...game.player.closedTrades].sort((left, right) => right.profit - left.profit);
    const run = computeRunStats(game);
    return {
      run,
      summary,
      netWorthHistory: [...game.run.netWorthHistory, run.netWorth],
      insights: runInsights(game, run),
      passiveIncome: summary.passiveIncome,
      bestTrade: toHighlight(sorted[0], game.market.companies),
      worstTrade: toHighlight(sorted.at(-1), game.market.companies),
    };
  }, [game, summary]);
}
