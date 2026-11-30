import styles from './ProgressBar.module.css';

const FULL_PERCENT = 100;

type ProgressBarProps = {
  ratio: number;
  label: string;
  isThin?: boolean;
  milestones?: readonly number[];
};

export function ProgressBar({ ratio, label, isThin = false, milestones = [] }: ProgressBarProps) {
  const percent = Math.min(FULL_PERCENT, Math.max(0, ratio * FULL_PERCENT));
  return (
    <div
      className={`${styles.track} ${isThin ? styles.thin : ''}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={FULL_PERCENT}
    >
      <div className={styles.fill} style={{ width: `${percent}%` }} />
      {milestones.map((milestone) => (
        <span
          key={milestone}
          className={`${styles.milestone} ${ratio >= milestone ? styles.reached : ''}`}
          style={{ left: `${milestone * FULL_PERCENT}%` }}
        />
      ))}
    </div>
  );
}
