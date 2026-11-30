import { t } from '@/shared/i18n';
import { AUTO_START_MS } from './roleReveal.constants';
import styles from './RoleReveal.module.css';

type AutoStartBarProps = {
  onComplete: () => void;
};

export function AutoStartBar({ onComplete }: AutoStartBarProps) {
  return (
    <div className={styles.autoStart}>
      <span className={styles.autoStartLabel}>{t().START_TEXTS.autoStart}</span>
      <div className={styles.autoStartTrack}>
        <div
          className={styles.autoStartFill}
          style={{ animationDuration: `${AUTO_START_MS}ms` }}
          onAnimationEnd={onComplete}
        />
      </div>
    </div>
  );
}
