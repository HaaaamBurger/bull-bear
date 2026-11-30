import { INDEX_FUND_ID, MONTHS_PER_YEAR } from '@/game';
import { MetricGrid, MetricTile } from '@/shared/components';
import { formatPercent, formatPrice } from '@/shared/format';
import { t } from '@/shared/i18n';
import { PositionBar } from '../company-panel/PositionBar';
import { useInstrumentPosition } from '../company-panel/useCompanyPosition';
import { useInstrument } from '../shared/instruments';
import styles from './MarketIndex.module.css';

export function IndexFund() {
  const fund = useInstrument(INDEX_FUND_ID);
  const position = useInstrumentPosition(INDEX_FUND_ID);
  if (!fund) return null;
  const annualDividend = fund.monthlyDividendPerShare * MONTHS_PER_YEAR;

  return (
    <section className={styles.fund}>
      <h3 className={styles.fundTitle}>{t().INDEX_TEXTS.fundTitle}</h3>
      <PositionBar companyId={INDEX_FUND_ID} position={position} />
      <MetricGrid>
        <MetricTile {...t().INDEX_TEXTS.fundPrice} value={formatPrice(fund.price)} />
        <MetricTile
          {...t().INDEX_TEXTS.fundDividend}
          value={formatPrice(annualDividend)}
          caption={`${t().INDEX_TEXTS.yield} ${formatPercent(annualDividend / fund.price)}`}
        />
      </MetricGrid>
    </section>
  );
}
