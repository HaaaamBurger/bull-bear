import { INDEX_SELECTION_ID } from '@/shared/constants/selection';
import { t } from '@/shared/i18n';
import { formatIndexPoints, formatSignedPercent, toneOf } from '@/shared/format';
import { useGameStore } from '@/store/game.store';
import { useIndexStats } from '../market-index/useIndexStats';
import styles from './Hud.module.css';

export function HudIndex() {
  const { value, dayChange } = useIndexStats();
  const selectCompany = useGameStore((state) => state.selectCompany);

  return (
    <button
      type="button"
      className={`${styles.stat} ${styles.indexButton}`}
      onClick={() => selectCompany(INDEX_SELECTION_ID)}
    >
      <span className={styles.label}>{t().INDEX_TEXTS.hudLabel}</span>
      <span className={`${styles.value} ${styles.indexValue}`}>
        <span className={styles.indexPoints}>{formatIndexPoints(value)}</span>
        <small className={`${styles.indexChange} ${toneOf(dayChange)}`}>
          {formatSignedPercent(dayChange)}
        </small>
      </span>
    </button>
  );
}
