import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { professionName } from '../shared/catalogTexts';
import styles from './DailyChallenge.module.css';
import { useDailyChallenge } from './useDailyChallenge';

type DailyChallengeCardProps = {
  onPlay: (dailyKey: string, professionId: string) => void;
};

export function DailyChallengeCard({ onPlay }: DailyChallengeCardProps) {
  const { dateKey, professionId, bestResult } = useDailyChallenge();
  const texts = t().DAILY_TEXTS;
  const bestText = bestResult ? `${texts.bestScore}: ${bestResult.score}` : texts.noResult;

  return (
    <section className={styles.card} aria-labelledby="daily-challenge-title">
      <div className={styles.info}>
        <h2 id="daily-challenge-title" className={styles.title}>
          {texts.title}
        </h2>
        <span className={styles.details}>
          {professionName(professionId)} · {bestText}
        </span>
      </div>
      <Button size="small" onClick={() => onPlay(dateKey, professionId)}>
        {bestResult ? texts.replay : texts.play}
      </Button>
    </section>
  );
}
