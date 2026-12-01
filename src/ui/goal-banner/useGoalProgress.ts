import { useMemo } from 'react';
import { useFinancialSummary } from '@/store/hooks';

export type GoalProgress = {
  passiveIncome: number;
  expenses: number;
  ratio: number;
  shortfall: number;
};

export function useGoalProgress(): GoalProgress {
  const { passiveIncome, totalExpenses, goalProgress } = useFinancialSummary();
  return useMemo(
    () => ({
      passiveIncome,
      expenses: totalExpenses,
      ratio: Math.min(1, Math.max(0, goalProgress)),
      shortfall: Math.max(0, totalExpenses - passiveIncome),
    }),
    [passiveIncome, totalExpenses, goalProgress],
  );
}
