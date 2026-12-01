import { AnimatedValue } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatPercent, formatSignedMoney } from '@/shared/format';
import styles from './GoalBanner.module.css';
import { GoalTrack } from './GoalTrack';
import { useGoalProgress } from './useGoalProgress';

type GoalBannerProps = { className?: string };

export function GoalBanner({ className = '' }: GoalBannerProps) {
  const { passiveIncome, expenses, ratio, shortfall } = useGoalProgress();
  const texts = t().HUD_TEXTS;

  return (
    <section className={`${styles.banner} ${className}`} aria-label={texts.goal}>
      <div className={styles.worth}>
        <span className={styles.label}>
          {texts.goal} · {texts.goalPassive} / {texts.goalExpenses}
        </span>
        <span className={`${styles.worthValue} up`}>
          <AnimatedValue value={passiveIncome} format={formatMoney} formatDelta={formatSignedMoney} />
          <span className={styles.detail}>
            {' / '}
            {formatMoney(expenses)}
            {texts.goalPerMonth}
          </span>
        </span>
      </div>
      <GoalTrack ratio={ratio} target={expenses} />
      <div className={styles.summary}>
        <span className={styles.percent}>{formatPercent(ratio)}</span>
        <span className={styles.detail}>
          {texts.goalRemaining} {formatMoney(shortfall)}
          {texts.goalPerMonth}
        </span>
      </div>
    </section>
  );
}
