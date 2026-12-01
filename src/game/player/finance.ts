import { dividendTax } from '../economy/taxes';
import { findInstrument, monthlyDividendPerShare } from '../market/instruments';
import { roundMoney, sumBy } from '../math';
import { livingExpenses } from './lifestyle';
import type { Company, Holding, PlayerState } from '../types';

export type FinancialSummary = {
  salary: number;
  dividendIncome: number;
  dividendTax: number;
  assetIncome: number;
  passiveIncome: number;
  totalIncome: number;
  livingExpenses: number;
  liabilityPayments: number;
  totalExpenses: number;
  cashFlow: number;
  portfolioValue: number;
  otherAssetsValue: number;
  totalLiabilities: number;
  netWorth: number;
  goalProgress: number;
};

export { monthlyDividendPerShare };

export function holdingDividend(holding: Holding, companies: Company[]): number {
  const instrument = findInstrument(companies, holding.companyId);
  return instrument ? instrument.monthlyDividendPerShare * holding.quantity : 0;
}

export function holdingValue(holding: Holding, companies: Company[]): number {
  const instrument = findInstrument(companies, holding.companyId);
  return instrument ? instrument.price * holding.quantity : 0;
}

export function dividendIncome(player: PlayerState, companies: Company[]): number {
  return roundMoney(sumBy(player.holdings, (holding) => holdingDividend(holding, companies)));
}

export function assetIncome(player: PlayerState): number {
  return sumBy(player.otherAssets, (asset) => asset.monthlyIncome);
}

export function passiveIncome(player: PlayerState, companies: Company[]): number {
  const dividends = dividendIncome(player, companies);
  return roundMoney(dividends - dividendTax(dividends) + assetIncome(player));
}

export function liabilityPayments(player: PlayerState): number {
  return sumBy(player.liabilities, (liability) => Math.min(liability.monthlyPayment, liability.balance));
}

export function totalExpenses(player: PlayerState): number {
  return livingExpenses(player) + liabilityPayments(player);
}

export function portfolioValue(player: PlayerState, companies: Company[]): number {
  return roundMoney(sumBy(player.holdings, (holding) => holdingValue(holding, companies)));
}

export function netWorth(player: PlayerState, companies: Company[]): number {
  const otherAssetsValue = sumBy(player.otherAssets, (asset) => asset.cost);
  const totalLiabilities = sumBy(player.liabilities, (liability) => liability.balance);
  return roundMoney(player.cash + portfolioValue(player, companies) + otherAssetsValue - totalLiabilities);
}

export function goalProgress(passive: number, expenses: number): number {
  return expenses > 0 ? passive / expenses : 1;
}

export function hasLeftRatRace(player: PlayerState, companies: Company[]): boolean {
  return passiveIncome(player, companies) >= totalExpenses(player);
}

export function computeFinancialSummary(player: PlayerState, companies: Company[]): FinancialSummary {
  const dividends = dividendIncome(player, companies);
  const passive = passiveIncome(player, companies);
  const expenses = totalExpenses(player);
  const portfolio = portfolioValue(player, companies);
  const otherAssetsValue = sumBy(player.otherAssets, (asset) => asset.cost);
  const totalLiabilities = sumBy(player.liabilities, (liability) => liability.balance);
  const worth = roundMoney(player.cash + portfolio + otherAssetsValue - totalLiabilities);
  return {
    salary: player.salary,
    dividendIncome: dividends,
    dividendTax: dividendTax(dividends),
    assetIncome: assetIncome(player),
    passiveIncome: passive,
    totalIncome: roundMoney(player.salary + passive),
    livingExpenses: livingExpenses(player),
    liabilityPayments: liabilityPayments(player),
    totalExpenses: expenses,
    cashFlow: roundMoney(player.salary + passive - expenses),
    portfolioValue: portfolio,
    otherAssetsValue,
    totalLiabilities,
    netWorth: worth,
    goalProgress: goalProgress(passive, expenses),
  };
}
