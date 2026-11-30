import { describe, expect, it } from 'vitest';
import { buildCompany, buildPlayer } from '../testing/fixtures';
import { settleMonth } from './monthly-cash';

describe('settleMonth', () => {
  it('pays salary and taxed dividends, charges expenses and loan payments', () => {
    const company = buildCompany({ eps: 12, payoutRatio: 0.5 });
    const player = buildPlayer({ holdings: [{ companyId: company.id, quantity: 10, averagePrice: 100 }] });
    const { player: settled, settlement } = settleMonth(player, [company], 3);
    expect(settlement).toEqual({
      month: 3,
      salary: 3000,
      dividends: 5,
      dividendTax: 0.5,
      assetIncome: 0,
      livingExpenses: 1000,
      liabilityPayments: 200,
      cashFlow: 1804.5,
    });
    expect(settled.cash).toBe(2804.5);
    expect(settled.liabilities[0]?.balance).toBe(300);
  });

  it('removes liabilities once they are paid off', () => {
    const player = buildPlayer({
      liabilities: [{ id: 'loan', nameKey: 'loan', balance: 100, monthlyPayment: 200 }],
    });
    const { player: settled, settlement } = settleMonth(player, [], 0);
    expect(settlement.liabilityPayments).toBe(100);
    expect(settled.liabilities).toEqual([]);
  });
});
