import { t } from '@/shared/i18n';
import { formatIndexPoints, formatSignedPercent, toneOf } from '@/shared/format';
import styles from './MarketIndex.module.css';

type IndexHeaderProps = {
  value: number;
  dayChange: number;
};

export function IndexHeader({ value, dayChange }: IndexHeaderProps) {
  return (
    <div className={styles.header}>
      <div>
        <h2 className={styles.ticker}>
          {t().INDEX_TEXTS.ticker} <span className={styles.name}>{t().INDEX_TEXTS.name}</span>
        </h2>
        <p className={styles.description}>{t().INDEX_TEXTS.description}</p>
      </div>
      <div className={styles.valueBlock}>
        <div className={styles.value}>
          {formatIndexPoints(value)}
          <span className={styles.unit}>{t().INDEX_TEXTS.points}</span>
        </div>
        <div className={`${styles.change} ${toneOf(dayChange)}`}>{formatSignedPercent(dayChange)}</div>
      </div>
    </div>
  );
}
