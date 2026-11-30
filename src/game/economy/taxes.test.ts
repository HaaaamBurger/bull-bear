import { describe, expect, it } from 'vitest';
import { CAPITAL_GAINS_TAX_RATE, DIVIDEND_TAX_RATE } from '../config';
import { afterDividendTax, capitalGainsTax, dividendTax } from './taxes';

describe('taxes', () => {
  it('taxes only the positive part of a capital gain', () => {
    expect(capitalGainsTax(1500, 1000)).toBe(500 * CAPITAL_GAINS_TAX_RATE);
    expect(capitalGainsTax(800, 1000)).toBe(0);
  });

  it('withholds tax from dividends', () => {
    expect(dividendTax(200)).toBe(200 * DIVIDEND_TAX_RATE);
    expect(afterDividendTax(200)).toBe(200 * (1 - DIVIDEND_TAX_RATE));
    expect(dividendTax(-10)).toBe(0);
  });
});
