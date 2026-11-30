import { AnimatedValue } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatPercent, formatSignedMoney, toneOf } from '@/shared/format';
import styles from './GoalBanner.module.css';
import { GoalTrack } from './GoalTrack';
import { useGoalProgress } from './useGoalProgress';

export function GoalBanner() {
  const { netWorth, target, ratio, remaining, monthlyChange } = useGoalProgress();
  const texts = t().HUD_TEXTS;

  return (
    <section className={styles.banner} aria-label={texts.goal}>
      <div className={styles.worth}>
        <span className={styles.label}>
          {texts.goal} · {formatMoney(target)}
        </span>
        <span className={`${styles.worthValue} ${toneOf(Math.min(0, netWorth))}`}>
          <AnimatedValue value={netWorth} format={formatMoney} formatDelta={formatSignedMoney} />
        </span>
      </div>
      <GoalTrack ratio={ratio} target={target} />
      <div className={styles.summary}>
        <span className={styles.percent}>{formatPercent(ratio)}</span>
        <span className={styles.detail}>
          {texts.goalRemaining} {formatMoney(remaining)}
          {monthlyChange !== null && (
            <span className={toneOf(monthlyChange)}>
              {' · '}
              {formatSignedMoney(monthlyChange)} {texts.goalThisMonth}
            </span>
          )}
        </span>
      </div>
    </section>
  );
}
