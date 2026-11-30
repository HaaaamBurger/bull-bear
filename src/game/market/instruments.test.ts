import { describe, expect, it } from 'vitest';
import { INDEX_FUND_ID, INDEX_FUND_UNITS } from '../config';
import { computeFinancialSummary } from '../player/finance';
import { buyShares, sellShares } from '../player/trading';
import { buildCompany, buildGame, withPlayer } from '../testing/fixtures';
import type { GameState } from '../types';
import { findInstrument, indexFundMonthlyDividend, indexFundPrice } from './instruments';

const big = buildCompany({
  id: 'big',
  price: 100,
  sharesOutstanding: INDEX_FUND_UNITS,
  eps: 12,
  payoutRatio: 0.5,
});
const small = buildCompany({
  id: 'small',
  price: 50,
  sharesOutstanding: INDEX_FUND_UNITS,
  eps: 6,
  payoutRatio: 0,
});

function scalePrices(state: GameState, factor: number): GameState {
  const companies = state.market.companies.map((company) => ({ ...company, price: company.price * factor }));
  return { ...state, market: { ...state.market, companies } };
}

describe('index fund', () => {
  it('is priced from the whole market cap', () => {
    expect(indexFundPrice([big, small])).toBe(150);
    expect(indexFundPrice([{ ...big, price: 200 }, small])).toBe(250);
  });

  it('pays the market-cap weighted dividends of its companies', () => {
    expect(indexFundMonthlyDividend([big, small])).toBeCloseTo((12 * 0.5) / 12);
  });

  it('can be bought and sold like a stock', () => {
    const game = withPlayer(buildGame(), { cash: 100_000 });
    const bought = buyShares(game, INDEX_FUND_ID, 10);
    if (!bought.ok) throw new Error(bought.error);
    expect(bought.value.player.holdings).toEqual([
      expect.objectContaining({ companyId: INDEX_FUND_ID, quantity: 10 }),
    ]);
    const sold = sellShares(bought.value, INDEX_FUND_ID, 10);
    expect(sold.ok && sold.value.player.holdings).toEqual([]);
  });

  it('counts towards net worth and rises with the market', () => {
    const game = withPlayer(buildGame(), { cash: 100_000 });
    const bought = buyShares(game, INDEX_FUND_ID, 100);
    if (!bought.ok) throw new Error(bought.error);
    const fund = findInstrument(bought.value.market.companies, INDEX_FUND_ID)!;
    const before = computeFinancialSummary(bought.value.player, bought.value.market.companies);
    expect(before.portfolioValue).toBeCloseTo(fund.price * 100);
    expect(before.dividendIncome).toBeCloseTo(fund.monthlyDividendPerShare * 100, 1);
    const rallied = scalePrices(bought.value, 1.2);
    const after = computeFinancialSummary(rallied.player, rallied.market.companies);
    expect(after.netWorth - before.netWorth).toBeCloseTo(before.portfolioValue * 0.2, -1);
  });
});
