import { useMemo } from 'react';
import { Sparkline } from '@/shared/components';
import { INDEX_SELECTION_ID } from '@/shared/constants/selection';
import { t } from '@/shared/i18n';
import { formatIndexPoints, formatSignedPercent, toneOf } from '@/shared/format';
import { useGameStore } from '@/store/game.store';
import { selectIsIndexSelected } from '@/store/selectors';
import listStyles from '../company-list/CompanyList.module.css';
import { SPARKLINE_DAYS } from '../company-list/companyList.constants';
import { useIndexStats } from './useIndexStats';

export function IndexRow() {
  const stats = useIndexStats();
  const isSelected = useGameStore(selectIsIndexSelected);
  const selectCompany = useGameStore((state) => state.selectCompany);
  const closes = useMemo(
    () => stats.history.slice(-SPARKLINE_DAYS).map((candle) => candle.close),
    [stats.history],
  );
  const isRising = (closes.at(-1) ?? 0) >= (closes[0] ?? 0);

  return (
    <button
      type="button"
      className={`${listStyles.row} ${listStyles.indexRow} ${isSelected ? listStyles.selected : ''}`}
      onClick={() => selectCompany(INDEX_SELECTION_ID)}
    >
      <span className={listStyles.ticker}>{t().INDEX_TEXTS.ticker}</span>
      <Sparkline values={closes} isRising={isRising} />
      <span className={listStyles.price}>{formatIndexPoints(stats.value)}</span>
      <span className={listStyles.meta}>{t().INDEX_TEXTS.name}</span>
      <span />
      <span className={`${listStyles.change} ${toneOf(stats.dayChange)}`}>
        {formatSignedPercent(stats.dayChange)}
      </span>
    </button>
  );
}
