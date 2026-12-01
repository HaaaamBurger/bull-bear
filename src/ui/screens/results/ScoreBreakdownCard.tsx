import { SCORE_GOAL_POINTS, SCORE_RESILIENCE_POINTS, SCORE_SPEED_POINTS, type ScoreBreakdown } from '@/game';
import { ProgressBar, StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { ResultCard } from './ResultCard';
import styles from './Results.module.css';

type ScoreBreakdownCardProps = { breakdown: ScoreBreakdown };

type ScorePart = { label: string; points: number; max: number };

export function ScoreBreakdownCard({ breakdown }: ScoreBreakdownCardProps) {
  const texts = t().RESULTS_TEXTS;
  const parts: ScorePart[] = [
    { label: texts.goalPoints, points: breakdown.goal, max: SCORE_GOAL_POINTS },
    { label: texts.speedPoints, points: breakdown.speed, max: SCORE_SPEED_POINTS },
    { label: texts.resiliencePoints, points: breakdown.resilience, max: SCORE_RESILIENCE_POINTS },
  ];
  return (
    <ResultCard title={texts.scoreTitle}>
      {parts.map((part) => (
        <div key={part.label} className={styles.scorePart}>
          <StatLine label={part.label} value={`${part.points} / ${part.max}`} />
          <ProgressBar ratio={part.points / part.max} label={part.label} isThin />
        </div>
      ))}
      <StatLine label={t().GAME_OVER_TEXTS.score} value={breakdown.total} isTotal />
    </ResultCard>
  );
}
