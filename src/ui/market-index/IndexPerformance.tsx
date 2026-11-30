import { MetricGrid, MetricTile } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatSignedPercent, toneOf } from '@/shared/format';
import type { IndexStats } from './useIndexStats';

type IndexPerformanceProps = { stats: IndexStats };

function formatOptionalChange(change: number | null): string {
  return change === null ? t().INDEX_TEXTS.notAvailable : formatSignedPercent(change);
}

export function IndexPerformance({ stats }: IndexPerformanceProps) {
  return (
    <MetricGrid>
      <MetricTile
        {...t().INDEX_TEXTS.dayChange}
        value={formatSignedPercent(stats.dayChange)}
        tone={toneOf(stats.dayChange)}
      />
      <MetricTile
        {...t().INDEX_TEXTS.sinceStart}
        value={formatOptionalChange(stats.sinceStartChange)}
        tone={toneOf(stats.sinceStartChange ?? 0)}
      />
      <MetricTile
        {...t().INDEX_TEXTS.yearChange}
        value={formatOptionalChange(stats.yearChange)}
        tone={toneOf(stats.yearChange ?? 0)}
      />
    </MetricGrid>
  );
}
