import { useMemo } from 'react';
import { TARGET_NET_WORTH } from '@/game';
import { useActiveGame, useFinancialSummary } from '@/store/hooks';

export type GoalProgress = {
  netWorth: number;
  target: number;
  ratio: number;
  remaining: number;
  monthlyChange: number | null;
};

function lastMonthChange(netWorth: number, history: readonly number[]): number | null {
  const lastClosed = history.at(-1);
  return history.length > 1 && lastClosed !== undefined ? netWorth - lastClosed : null;
}

export function useGoalProgress(): GoalProgress {
  const { run } = useActiveGame();
  const { netWorth } = useFinancialSummary();
  return useMemo(
    () => ({
      netWorth,
      target: TARGET_NET_WORTH,
      ratio: Math.min(1, Math.max(0, netWorth / TARGET_NET_WORTH)),
      remaining: Math.max(0, TARGET_NET_WORTH - netWorth),
      monthlyChange: lastMonthChange(netWorth, run.netWorthHistory),
    }),
    [netWorth, run.netWorthHistory],
  );
}
