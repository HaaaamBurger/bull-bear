import { useMemo } from 'react';
import {
  dividendIncome,
  dividendTax,
  holdingDividend,
  holdingValue,
  lifestyleAdjustment,
  type Company,
  type PlayerState,
} from '@/game';
import { t } from '@/shared/i18n';
import { useActiveGame } from '@/store/hooks';
import { ledgerName } from '../shared/catalogTexts';
import { instrumentTicker } from '../shared/instruments';

export type StatementRow = { id: string; label: string; amount: number };

export type StatementSections = {
  income: StatementRow[];
  expenses: StatementRow[];
  assets: StatementRow[];
};

const tickerOf = (companies: Company[], instrumentId: string): string =>
  instrumentTicker(instrumentId, companies);

function buildIncomeRows(player: PlayerState, companies: Company[]): StatementRow[] {
  const dividends = player.holdings.map((holding) => ({
    id: `dividend-${holding.companyId}`,
    label: `${t().STATEMENT_TEXTS.dividendsOf} ${tickerOf(companies, holding.companyId)}`,
    amount: holdingDividend(holding, companies),
  }));
  const assets = player.otherAssets.map((asset) => ({
    id: asset.id,
    label: ledgerName(asset.nameKey),
    amount: asset.monthlyIncome,
  }));
  return [
    { id: 'salary', label: t().STATEMENT_TEXTS.salary, amount: player.salary },
    ...dividends,
    ...assets,
  ];
}

function buildDividendTaxRows(player: PlayerState, companies: Company[]): StatementRow[] {
  const tax = dividendTax(dividendIncome(player, companies));
  if (tax <= 0) return [];
  return [{ id: 'dividend-tax', label: t().STATEMENT_TEXTS.dividendTax, amount: tax }];
}

function buildExpenseRows(player: PlayerState, companies: Company[]): StatementRow[] {
  const living = player.expenses.map(({ id, nameKey, amount }) => ({
    id,
    label: ledgerName(nameKey),
    amount,
  }));
  const payments = player.liabilities.map((liability) => ({
    id: `payment-${liability.id}`,
    label: `${t().STATEMENT_TEXTS.paymentOf}: ${ledgerName(liability.nameKey)}`,
    amount: Math.min(liability.monthlyPayment, liability.balance),
  }));
  return [...living, ...buildLifestyleRows(player), ...payments, ...buildDividendTaxRows(player, companies)];
}

function buildLifestyleRows(player: PlayerState): StatementRow[] {
  const adjustment = lifestyleAdjustment(player);
  if (adjustment === 0) return [];
  return [{ id: 'lifestyle', label: t().STATEMENT_TEXTS.lifestyleAdjustment, amount: adjustment }];
}

function buildAssetRows(player: PlayerState, companies: Company[]): StatementRow[] {
  const cash = { id: 'cash', label: t().STATEMENT_TEXTS.cash, amount: player.cash };
  const stocks = player.holdings.map((holding) => ({
    id: `holding-${holding.companyId}`,
    label: `${tickerOf(companies, holding.companyId)} × ${holding.quantity}`,
    amount: holdingValue(holding, companies),
  }));
  const other = player.otherAssets.map((asset) => ({
    id: asset.id,
    label: ledgerName(asset.nameKey),
    amount: asset.cost,
  }));
  return [cash, ...stocks, ...other];
}

export function useStatementSections(): StatementSections {
  const { player, market } = useActiveGame();
  return useMemo(
    () => ({
      income: buildIncomeRows(player, market.companies),
      expenses: buildExpenseRows(player, market.companies),
      assets: buildAssetRows(player, market.companies),
    }),
    [player, market.companies],
  );
}
