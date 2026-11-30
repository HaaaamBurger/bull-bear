import { t } from '@/shared/i18n';
import { BOARD_SEAT_STAKE } from '@/game';
import { formatPercent, formatSignedMoney, toneOf } from '@/shared/format';
import styles from './TradeDialog.module.css';
import type { TradeImpact } from './useTradeForm';

type TradeImpactViewProps = { impact: TradeImpact };

export function TradeImpactView({ impact }: TradeImpactViewProps) {
  return (
    <div className={styles.impact}>
      <span className={styles.impactTitle}>{t().TRADE_TEXTS.impactTitle}</span>
      <div className={styles.impactLine}>
        <span>{t().TRADE_TEXTS.passiveChange}</span>
        <strong className={toneOf(impact.passiveIncomeChange)}>
          {formatSignedMoney(impact.passiveIncomeChange)}
          {t().TRADE_TEXTS.perMonth}
        </strong>
      </div>
      {impact.ownershipAfter !== null && (
        <div className={styles.impactLine}>
          <span title={t().TRADE_TEXTS.boardSeatHint.replace('{threshold}', formatPercent(BOARD_SEAT_STAKE))}>
            {t().TRADE_TEXTS.ownership}
          </span>
          <strong className={impact.ownershipAfter >= BOARD_SEAT_STAKE ? 'up' : ''}>
            {formatPercent(impact.ownershipAfter)}
          </strong>
        </div>
      )}
      {impact.realizedProfit !== null && (
        <div className={styles.impactLine}>
          <span>{t().TRADE_TEXTS.realizedProfit}</span>
          <strong className={toneOf(impact.realizedProfit)}>
            {formatSignedMoney(impact.realizedProfit)}
          </strong>
        </div>
      )}
    </div>
  );
}
