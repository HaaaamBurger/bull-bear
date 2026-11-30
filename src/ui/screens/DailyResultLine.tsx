import { StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useActiveGame } from '@/store/hooks';
import { useRecordsStore } from '@/store/records.store';
import styles from './Screens.module.css';

export function DailyResultLine() {
  const { challenge } = useActiveGame();
  const dateKey = challenge?.dateKey ?? '';
  const bestResult = useRecordsStore((state) => state.bestDailyResults[dateKey] ?? null);
  if (!challenge) return null;
  return (
    <div className={styles.stats}>
      <StatLine label={t().GAME_OVER_TEXTS.dailyResult} value={challenge.dateKey} />
      {bestResult && <StatLine label={t().GAME_OVER_TEXTS.bestScore} value={bestResult.score} />}
    </div>
  );
}
