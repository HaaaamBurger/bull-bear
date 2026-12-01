import { describe, expect, it } from 'vitest';
import { buildCompany, buildPlayer } from '../testing/fixtures';
import { computeFinancialSummary } from './finance';

describe('computeFinancialSummary', () => {
  const company = buildCompany({ price: 100, eps: 10, payoutRatio: 0.6 });

  it('calculates income, expenses and cash flow', () => {
    const player = buildPlayer({
      holdings: [{ companyId: company.id, quantity: 10, averagePrice: 90 }],
      otherAssets: [{ id: 'flat', nameKey: 'flat', cost: 5000, monthlyIncome: 300 }],
    });
    const summary = computeFinancialSummary(player, [company]);
    expect(summary.dividendIncome).toBe(5);
    expect(summary.dividendTax).toBe(0.5);
    expect(summary.passiveIncome).toBe(304.5);
    expect(summary.totalExpenses).toBe(1200);
    expect(summary.cashFlow).toBe(3000 + 304.5 - 1200);
    expect(summary.portfolioValue).toBe(1000);
    expect(summary.netWorth).toBe(1000 + 1000 + 5000 - 500);
  });

  it('keeps dividends when the price falls', () => {
    const player = buildPlayer({ holdings: [{ companyId: company.id, quantity: 10, averagePrice: 90 }] });
    const crashed = { ...company, price: 40 };
    expect(computeFinancialSummary(player, [crashed]).dividendIncome).toBe(5);
  });

  it('reports goal progress as passive income over expenses', () => {
    const player = buildPlayer({
      expenses: [{ id: 'rent', nameKey: 'rent', amount: 800 }],
      liabilities: [{ id: 'loan', nameKey: 'loan', balance: 500, monthlyPayment: 200 }],
      otherAssets: [{ id: 'biz', nameKey: 'biz', cost: 0, monthlyIncome: 500 }],
    });
    expect(computeFinancialSummary(player, [company]).goalProgress).toBeCloseTo(0.5);
  });
});
