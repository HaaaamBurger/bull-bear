import { StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney } from '@/shared/format';
import styles from './FinancialStatement.module.css';
import type { StatementRow } from './useStatementSections';

type StatementSectionProps = {
  title: string;
  rows: StatementRow[];
  totalLabel: string;
  total: number;
};

export function StatementSection({ title, rows, totalLabel, total }: StatementSectionProps) {
  return (
    <div className={styles.section}>
      <h3>{title}</h3>
      {rows.length === 0 && <p className={styles.empty}>{t().STATEMENT_TEXTS.empty}</p>}
      {rows.map((row) => (
        <StatLine key={row.id} label={row.label} value={formatMoney(row.amount)} />
      ))}
      <StatLine label={totalLabel} value={formatMoney(total)} isTotal />
    </div>
  );
}
