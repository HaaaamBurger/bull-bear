import { CAPITAL_GAINS_TAX_RATE, DIVIDEND_TAX_RATE } from '../config';
import { roundMoney } from '../math';

export function capitalGainsTax(proceeds: number, costBasis: number): number {
  return roundMoney(Math.max(0, proceeds - costBasis) * CAPITAL_GAINS_TAX_RATE);
}

export function dividendTax(grossDividends: number): number {
  return roundMoney(Math.max(0, grossDividends) * DIVIDEND_TAX_RATE);
}

export function afterDividendTax(grossDividends: number): number {
  return roundMoney(grossDividends - dividendTax(grossDividends));
}
