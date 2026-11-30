import { INDEX_SELECTION_ID } from '@/shared/constants/selection';
import { PriceChart } from '../company-panel/PriceChart';
import { IndexComposition } from './IndexComposition';
import { IndexFund } from './IndexFund';
import { IndexHeader } from './IndexHeader';
import { IndexPerformance } from './IndexPerformance';
import styles from './MarketIndex.module.css';
import { useIndexStats } from './useIndexStats';

export function IndexContent() {
  const stats = useIndexStats();
  const chartData = { companyId: INDEX_SELECTION_ID, candles: stats.history, averagePrice: null };

  return (
    <div className={styles.content}>
      <IndexHeader value={stats.value} dayChange={stats.dayChange} />
      <PriceChart data={chartData} />
      <IndexFund />
      <IndexPerformance stats={stats} />
      <IndexComposition />
    </div>
  );
}
