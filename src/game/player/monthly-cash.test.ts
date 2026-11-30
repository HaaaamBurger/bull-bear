import { describe, expect, it } from 'vitest';
import { buildCompany, buildPlayer } from '../testing/fixtures';
import { cashInterest, settleMonth } from './monthly-cash';

const NO_RATE = 0;

describe('settleMonth', () => {
  it('pays salary and taxed dividends, charges expenses and loan payments', () => {
    const company = buildCompany({ eps: 12, payoutRatio: 0.5 });
    const player = buildPlayer({ holdings: [{ companyId: company.id, quantity: 10, averagePrice: 100 }] });
    const { player: settled, settlement } = settleMonth(
      player,
      { companies: [company], interestRate: NO_RATE },
      3,
    );
    expect(settlement).toEqual({
      month: 3,
      salary: 3000,
      dividends: 5,
      dividendTax: 0.5,
      cashInterest: 0,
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
    const { player: settled, settlement } = settleMonth(player, { companies: [], interestRate: NO_RATE }, 0);
    expect(settlement.liabilityPayments).toBe(100);
    expect(settled.liabilities).toEqual([]);
  });

  it('pays interest on positive cash only', () => {
    const player = buildPlayer({ cash: 12_000 });
    const { settlement } = settleMonth(player, { companies: [], interestRate: 0.06 }, 0);
    expect(settlement.cashInterest).toBe(30);
    expect(cashInterest(-5000, 0.06)).toBe(0);
  });
});
