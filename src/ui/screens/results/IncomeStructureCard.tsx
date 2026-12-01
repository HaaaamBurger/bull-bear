import type { FinancialSummary } from '@/game';
import { ProgressBar, StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatPercent } from '@/shared/format';
import { ResultCard } from './ResultCard';

type IncomeStructureCardProps = { summary: FinancialSummary };

export function IncomeStructureCard({ summary }: IncomeStructureCardProps) {
  const texts = t().RESULTS_TEXTS;
  const dividendsAfterTax = summary.dividendIncome - summary.dividendTax;
  return (
    <ResultCard title={texts.incomeTitle}>
      <StatLine label={texts.salary} value={formatMoney(summary.salary)} />
      <StatLine label={texts.dividends} value={formatMoney(dividendsAfterTax)} tone="up" />
      <StatLine label={texts.deals} value={formatMoney(summary.assetIncome)} tone="up" />
      <StatLine label={texts.expenses} value={formatMoney(-summary.totalExpenses)} tone="down" />
      <StatLine label={texts.coverage} value={formatPercent(summary.goalProgress)} isTotal />
      <ProgressBar ratio={summary.goalProgress} label={texts.coverage} />
    </ResultCard>
  );
}
