import { t } from '@/shared/i18n';
import { formatCompactMoney } from '@/shared/format';
import { GOAL_FLAG, GOAL_MILESTONES } from './goalBanner.constants';
import styles from './GoalBanner.module.css';

const FULL_PERCENT = 100;

type GoalTrackProps = {
  ratio: number;
  target: number;
};

export function GoalTrack({ ratio, target }: GoalTrackProps) {
  const percent = ratio * FULL_PERCENT;
  return (
    <div className={styles.trackWrap}>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={t().HUD_TEXTS.goal}
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={FULL_PERCENT}
      >
        <div className={styles.fill} style={{ width: `${percent}%` }} />
        {GOAL_MILESTONES.map((milestone) => (
          <span
            key={milestone}
            className={`${styles.milestone} ${ratio >= milestone ? styles.reached : ''}`}
            style={{ left: `${milestone * FULL_PERCENT}%` }}
          >
            <span className={styles.milestoneLabel}>{formatCompactMoney(target * milestone)}</span>
          </span>
        ))}
        <span className={styles.flag} aria-hidden="true">
          {GOAL_FLAG}
        </span>
      </div>
    </div>
  );
}
