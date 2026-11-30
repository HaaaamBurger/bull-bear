import type { Liability } from '@/game';
import { Button, StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney } from '@/shared/format';
import styles from './FinancialStatement.module.css';
import { ledgerName } from '../shared/catalogTexts';

type LiabilityListProps = {
  liabilities: Liability[];
  cash: number;
  total: number;
  onRepay: (liabilityId: string) => void;
};

export function LiabilityList({ liabilities, cash, total, onRepay }: LiabilityListProps) {
  return (
    <div className={styles.section}>
      <h3>{t().STATEMENT_TEXTS.liabilities}</h3>
      {liabilities.length === 0 && <p className={styles.empty}>{t().STATEMENT_TEXTS.empty}</p>}
      {liabilities.map((liability) => (
        <div key={liability.id} className={styles.liability}>
          <span className={styles.liabilityName}>{ledgerName(liability.nameKey)}</span>
          <span className={styles.liabilityBalance}>{formatMoney(liability.balance)}</span>
          <Button
            size="small"
            variant="ghost"
            disabled={liability.balance > cash}
            onClick={() => onRepay(liability.id)}
          >
            {t().STATEMENT_TEXTS.repay}
          </Button>
        </div>
      ))}
      <StatLine label={t().STATEMENT_TEXTS.totalLiabilities} value={formatMoney(total)} isTotal />
    </div>
  );
}
