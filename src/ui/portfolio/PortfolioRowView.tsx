import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatPrice, formatSignedMoney, formatSignedPercent, toneOf } from '@/shared/format';
import styles from './Portfolio.module.css';
import type { PortfolioRow } from './usePortfolioRows';

type PortfolioRowViewProps = {
  row: PortfolioRow;
  isSelected: boolean;
  onSelect: (companyId: string) => void;
  onSell: (companyId: string) => void;
};

export function PortfolioRowView({ row, isSelected, onSelect, onSell }: PortfolioRowViewProps) {
  return (
    <tr className={isSelected ? styles.selected : ''} onClick={() => onSelect(row.companyId)}>
      <td className={styles.ticker}>{row.ticker}</td>
      <td>{row.quantity}</td>
      <td>{formatPrice(row.averagePrice)}</td>
      <td>{formatPrice(row.price)}</td>
      <td>{formatMoney(row.value)}</td>
      <td className={toneOf(row.profit)}>
        {formatSignedMoney(row.profit)} <small>({formatSignedPercent(row.profitRatio)})</small>
      </td>
      <td className="up">{formatPrice(row.monthlyDividend)}</td>
      <td>
        <Button
          size="small"
          variant="sell"
          onClick={(event) => {
            event.stopPropagation();
            onSell(row.companyId);
          }}
        >
          {t().PORTFOLIO_TEXTS.sellAll}
        </Button>
      </td>
    </tr>
  );
}
