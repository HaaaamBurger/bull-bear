import { t } from '@/shared/i18n';
import { formatMoney, formatPrice, formatSignedMoney, toneOf } from '@/shared/format';
import { useGameStore } from '@/store/game.store';
import styles from './Portfolio.module.css';
import { PortfolioRowView } from './PortfolioRowView';
import type { PortfolioRow, PortfolioTotals } from './usePortfolioRows';

const portfolioColumns = () => [
  t().PORTFOLIO_TEXTS.ticker,
  t().PORTFOLIO_TEXTS.quantity,
  t().PORTFOLIO_TEXTS.averagePrice,
  t().PORTFOLIO_TEXTS.price,
  t().PORTFOLIO_TEXTS.value,
  t().PORTFOLIO_TEXTS.profit,
  t().PORTFOLIO_TEXTS.dividend,
  '',
];

type PortfolioTableProps = { rows: PortfolioRow[]; totals: PortfolioTotals };

export function PortfolioTable({ rows, totals }: PortfolioTableProps) {
  const selectedCompanyId = useGameStore((state) => state.selectedCompanyId);
  const selectCompany = useGameStore((state) => state.selectCompany);
  const openTradeDialog = useGameStore((state) => state.openTradeDialog);

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          {portfolioColumns().map((column, index) => (
            <th key={`${column}-${index}`}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <PortfolioRowView
            key={row.companyId}
            row={row}
            isSelected={row.companyId === selectedCompanyId}
            onSelect={selectCompany}
            onSell={(companyId) => openTradeDialog('SELL', companyId)}
          />
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={4}>{t().PORTFOLIO_TEXTS.total}</td>
          <td>{formatMoney(totals.value)}</td>
          <td className={toneOf(totals.profit)}>{formatSignedMoney(totals.profit)}</td>
          <td className="up">{formatPrice(totals.monthlyDividend)}</td>
          <td />
        </tr>
      </tfoot>
    </table>
  );
}
