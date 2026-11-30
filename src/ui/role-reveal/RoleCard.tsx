import type { Profession } from '@/game';
import { StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatSignedMoney, toneOf } from '@/shared/format';
import { professionName } from '../shared/catalogTexts';
import { professionTotals } from './professionTotals';
import styles from './RoleReveal.module.css';

type RoleCardProps = {
  profession: Profession;
};

export function RoleCard({ profession }: RoleCardProps) {
  const totals = professionTotals(profession);
  const texts = t().START_TEXTS;
  return (
    <article className={`${styles.card} ${styles.revealed}`}>
      <h2 className={styles.roleName}>{professionName(profession.id)}</h2>
      <StatLine label={texts.salary} value={formatMoney(profession.salary)} />
      <StatLine label={texts.expenses} value={formatMoney(totals.monthlyExpenses)} />
      <StatLine label={texts.liabilities} value={formatMoney(totals.debt)} />
      <StatLine label={texts.cash} value={formatMoney(profession.startingCash)} />
      <StatLine
        label={texts.cashFlow}
        value={formatSignedMoney(totals.cashFlow)}
        tone={toneOf(totals.cashFlow)}
        isTotal
      />
    </article>
  );
}
