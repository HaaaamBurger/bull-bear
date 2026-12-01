import { Sparkline, StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, toneOf } from '@/shared/format';
import { ResultCard } from './ResultCard';
import styles from './Results.module.css';

type NetWorthJourneyCardProps = { history: number[] };

export function NetWorthJourneyCard({ history }: NetWorthJourneyCardProps) {
  const texts = t().RESULTS_TEXTS;
  const start = history[0] ?? 0;
  const end = history.at(-1) ?? start;
  return (
    <ResultCard title={texts.journeyTitle}>
      {history.length > 1 && (
        <Sparkline values={history} isRising={end >= start} className={styles.journey} />
      )}
      <StatLine label={texts.journeyStart} value={formatMoney(start)} tone={toneOf(Math.min(0, start))} />
      <StatLine label={texts.journeyPeak} value={formatMoney(Math.max(...history))} />
      <StatLine label={texts.journeyEnd} value={formatMoney(end)} tone={toneOf(end - start)} isTotal />
    </ResultCard>
  );
}
