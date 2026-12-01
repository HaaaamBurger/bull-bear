import type { RunInsightId } from '@/game';
import { t } from '@/shared/i18n';
import { ResultCard } from './ResultCard';
import styles from './Results.module.css';

type RunInsightsCardProps = { insights: RunInsightId[] };

export function RunInsightsCard({ insights }: RunInsightsCardProps) {
  const texts = t().RESULTS_TEXTS;
  if (insights.length === 0) return null;
  return (
    <ResultCard title={texts.insightsTitle}>
      <ul className={styles.insights}>
        {insights.map((id) => (
          <li key={id}>{texts.insights[id]}</li>
        ))}
      </ul>
    </ResultCard>
  );
}
