import { DAYS_PER_MONTH, monthProgress } from '@/game';
import { ProgressBar } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatTradingDate } from '@/shared/format';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import styles from './Hud.module.css';

export function GameDate() {
  const game = useActiveGame();
  const isPaused = useGameStore((state) => state.isPaused);
  const daysToPayday = DAYS_PER_MONTH - game.day;

  return (
    <div className={styles.date}>
      <span className={styles.label}>
        {t().HUD_TEXTS.date}
        {isPaused && <span className={styles.pausedMark}>{t().CLOCK_TEXTS.paused}</span>}
      </span>
      <span className={styles.value}>{formatTradingDate(game.month, game.day)}</span>
      <ProgressBar ratio={monthProgress(game)} label={t().CLOCK_TEXTS.daysToPayday} isThin />
      <span className={styles.caption}>
        {daysToPayday} {t().CLOCK_TEXTS.daysUnit} {t().CLOCK_TEXTS.daysToPayday}
      </span>
    </div>
  );
}
