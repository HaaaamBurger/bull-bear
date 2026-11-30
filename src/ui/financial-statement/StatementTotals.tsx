import { StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatSignedMoney, toneOf } from '@/shared/format';
import { useFinancialSummary } from '@/store/hooks';
import styles from './FinancialStatement.module.css';

export function StatementTotals() {
  const summary = useFinancialSummary();
  return (
    <div className={styles.footer}>
      <StatLine
        label={t().STATEMENT_TEXTS.passiveIncome}
        value={formatMoney(summary.passiveIncome)}
        tone="up"
      />
      <StatLine
        label={t().STATEMENT_TEXTS.cashFlow}
        value={formatSignedMoney(summary.cashFlow)}
        tone={toneOf(summary.cashFlow)}
      />
      <StatLine
        label={t().STATEMENT_TEXTS.netWorth}
        value={formatMoney(summary.netWorth)}
        tone={toneOf(summary.netWorth)}
      />
    </div>
  );
}
