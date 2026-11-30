import { describe, expect, it } from 'vitest';
import { capitalGainsTax } from '../economy/taxes';
import { findInstrument } from '../market/instruments';
import { findCompany } from '../market/market';
import { buildGame, withPlayer } from '../testing/fixtures';
import { buyShares, maxAffordableShares, quoteTrade, sellShares } from './trading';

const COMPANY_ID = 'nova';

function unwrap<T>(result: { ok: true; value: T } | { ok: false; error: string }): T {
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

describe('trading', () => {
  const game = withPlayer(buildGame(), { cash: 100_000 });
  const company = findInstrument(game.market.companies, COMPANY_ID)!;

  it('buys shares, charges commission and records the holding', () => {
    const after = unwrap(buyShares(game, COMPANY_ID, 10));
    const quote = quoteTrade(company, 10);
    expect(after.player.cash).toBeCloseTo(100_000 - quote.grossAmount - quote.commission);
    expect(after.player.holdings).toEqual([
      { companyId: COMPANY_ID, quantity: 10, averagePrice: Math.round(quote.pricePerShare * 100) / 100 },
    ]);
  });

  it('rejects purchases the player cannot afford', () => {
    const poor = withPlayer(game, { cash: 1 });
    expect(buyShares(poor, COMPANY_ID, 10)).toEqual({ ok: false, error: 'INSUFFICIENT_FUNDS' });
  });

  it('rejects invalid quantities and unknown companies', () => {
    expect(buyShares(game, COMPANY_ID, 0)).toEqual({ ok: false, error: 'INVALID_QUANTITY' });
    expect(buyShares(game, COMPANY_ID, 1.5)).toEqual({ ok: false, error: 'INVALID_QUANTITY' });
    expect(buyShares(game, 'ghost', 1)).toEqual({ ok: false, error: 'UNKNOWN_COMPANY' });
  });

  it('sells shares and records realised profit', () => {
    const bought = unwrap(buyShares(game, COMPANY_ID, 10));
    const sold = unwrap(sellShares(bought, COMPANY_ID, 4));
    expect(sold.player.holdings[0]?.quantity).toBe(6);
    expect(sold.player.closedTrades).toHaveLength(1);
    expect(sold.player.closedTrades[0]?.profit).toBeLessThan(0);
    expect(sold.player.closedTrades[0]?.tax).toBe(0);
  });

  it('withholds capital gains tax when selling at a profit', () => {
    const cheapHolding = withPlayer(game, {
      cash: 0,
      holdings: [{ companyId: COMPANY_ID, quantity: 10, averagePrice: 1 }],
    });
    const quote = quoteTrade(company, 10, 'SELL');
    const proceeds = quote.grossAmount - quote.commission;
    const tax = capitalGainsTax(proceeds, 10);
    const sold = unwrap(sellShares(cheapHolding, COMPANY_ID, 10));
    expect(tax).toBeGreaterThan(0);
    expect(sold.player.cash).toBeCloseTo(proceeds - tax);
    expect(sold.player.closedTrades[0]).toMatchObject({ tax, profit: expect.closeTo(proceeds - 10 - tax) });
  });

  it('removes the holding when everything is sold', () => {
    const bought = unwrap(buyShares(game, COMPANY_ID, 3));
    expect(unwrap(sellShares(bought, COMPANY_ID, 3)).player.holdings).toEqual([]);
  });

  it('rejects selling more than owned', () => {
    const bought = unwrap(buyShares(game, COMPANY_ID, 3));
    expect(sellShares(bought, COMPANY_ID, 4)).toEqual({ ok: false, error: 'INSUFFICIENT_SHARES' });
  });

  it('computes the max affordable quantity including commission', () => {
    const cash = 5000;
    const quantity = maxAffordableShares(company, cash);
    expect(buyShares(withPlayer(game, { cash }), COMPANY_ID, quantity).ok).toBe(true);
    expect(buyShares(withPlayer(game, { cash }), COMPANY_ID, quantity + 1).ok).toBe(false);
  });

  it('moves the price up on a big purchase and down on a big sale', () => {
    const rich = withPlayer(game, { cash: 1_000_000_000 });
    const bought = unwrap(buyShares(rich, COMPANY_ID, 2_000_000));
    const priceAfterBuy = findCompany(bought.market, COMPANY_ID)!.price;
    expect(priceAfterBuy).toBeGreaterThan(company.price);
    const sold = unwrap(sellShares(bought, COMPANY_ID, 2_000_000));
    expect(findCompany(sold.market, COMPANY_ID)!.price).toBeLessThan(priceAfterBuy);
  });

  it('charges more per share for bigger orders', () => {
    expect(quoteTrade(company, 1_000_000).pricePerShare).toBeGreaterThan(
      quoteTrade(company, 10).pricePerShare,
    );
  });

  it('never moves the index fund price', () => {
    const fund = findInstrument(game.market.companies, 'market-index')!;
    expect(quoteTrade(fund, 1_000_000).priceImpact).toBe(0);
  });
});
