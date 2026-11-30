import type { Profession } from '@/game';

export type ProfessionTotals = { monthlyExpenses: number; debt: number; cashFlow: number };

export function professionTotals(profession: Profession): ProfessionTotals {
  const living = profession.expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const payments = profession.liabilities.reduce((sum, liability) => sum + liability.monthlyPayment, 0);
  const debt = profession.liabilities.reduce((sum, liability) => sum + liability.balance, 0);
  const monthlyExpenses = living + payments;
  return { monthlyExpenses, debt, cashFlow: profession.salary - monthlyExpenses };
}
