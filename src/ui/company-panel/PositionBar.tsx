import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatPrice, formatSignedMoney, toneOf } from '@/shared/format';
import { useGameStore } from '@/store/game.store';
import styles from './CompanyPanel.module.css';
import type { CompanyPosition } from './useCompanyPosition';

type PositionBarProps = {
  companyId: string;
  position: CompanyPosition | null;
};

export function PositionBar({ companyId, position }: PositionBarProps) {
  const openTradeDialog = useGameStore((state) => state.openTradeDialog);
  return (
    <div className={styles.positionBar}>
      <Button variant="buy" onClick={() => openTradeDialog('BUY', companyId)}>
        {t().COMPANY_TEXTS.buy}
      </Button>
      <Button variant="sell" onClick={() => openTradeDialog('SELL', companyId)} disabled={!position}>
        {t().COMPANY_TEXTS.sell}
      </Button>
      {position && (
        <span className={styles.position}>
          {t().COMPANY_TEXTS.ownedShares} <strong>{position.quantity}</strong> {t().COMPANY_TEXTS.sharesUnit}{' '}
          · {formatMoney(position.value)} · {t().COMPANY_TEXTS.profit}{' '}
          <strong className={toneOf(position.unrealizedProfit)}>
            {formatSignedMoney(position.unrealizedProfit)}
          </strong>{' '}
          · <span className="up">+{formatPrice(position.monthlyDividend)}</span>{' '}
          {t().COMPANY_TEXTS.monthlyDividend}
        </span>
      )}
    </div>
  );
}
