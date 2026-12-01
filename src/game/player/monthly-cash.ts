import { CASH_INTEREST_SHARE, MONTHS_PER_YEAR } from '../config';
import { roundMoney, sumBy } from '../math';
import type { Liability, MarketState, MonthlySettlement, PlayerState } from '../types';
import { dividendTax } from '../economy/taxes';
import { assetIncome, dividendIncome } from './finance';
import { livingExpenses as lifestyleLivingExpenses } from './lifestyle';

export type SettlementResult = {
  player: PlayerState;
  settlement: MonthlySettlement;
};

export type SettlementMarket = Pick<MarketState, 'companies' | 'interestRate'>;

export function cashInterest(cash: number, interestRate: number): number {
  return roundMoney((Math.max(0, cash) * interestRate * CASH_INTEREST_SHARE) / MONTHS_PER_YEAR);
}

export function settleMonth(player: PlayerState, market: SettlementMarket, month: number): SettlementResult {
  const settlement = buildSettlement(player, market, month);
  const updated = {
    ...player,
    cash: roundMoney(player.cash + settlement.cashFlow),
    liabilities: player.liabilities.map(reduceBalanceByPayment).filter(isOutstanding),
  };
  return { player: updated, settlement };
}

export function payLiabilities(player: PlayerState): PlayerState {
  const paid = sumBy(player.liabilities, paymentOf);
  const liabilities = player.liabilities.map(reduceBalanceByPayment).filter(isOutstanding);
  return { ...player, cash: roundMoney(player.cash - paid), liabilities };
}

function buildSettlement(player: PlayerState, market: SettlementMarket, month: number): MonthlySettlement {
  const dividends = dividendIncome(player, market.companies);
  const interest = cashInterest(player.cash, market.interestRate);
  const tax = dividendTax(dividends);
  const otherIncome = assetIncome(player);
  const livingExpenses = lifestyleLivingExpenses(player);
  const liabilityPayments = sumBy(player.liabilities, paymentOf);
  return {
    month,
    salary: player.salary,
    dividends,
    dividendTax: tax,
    cashInterest: interest,
    assetIncome: otherIncome,
    livingExpenses,
    liabilityPayments,
    cashFlow: roundMoney(
      player.salary + dividends - tax + interest + otherIncome - livingExpenses - liabilityPayments,
    ),
  };
}

function paymentOf(liability: Liability): number {
  return Math.min(liability.monthlyPayment, liability.balance);
}

function reduceBalanceByPayment(liability: Liability): Liability {
  return { ...liability, balance: roundMoney(liability.balance - paymentOf(liability)) };
}

function isOutstanding(liability: Liability): boolean {
  return liability.balance > 0;
}
