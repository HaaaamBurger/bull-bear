import { Panel } from '@/shared/components';
import { t } from '@/shared/i18n';
import styles from './Portfolio.module.css';
import { PortfolioTable } from './PortfolioTable';
import { usePortfolio } from './usePortfolioRows';

type PortfolioPanelProps = { className?: string };

export function PortfolioPanel({ className }: PortfolioPanelProps) {
  const { rows, totals } = usePortfolio();
  return (
    <Panel title={t().PANEL_TITLES.portfolio} icon={t().PANEL_ICONS.portfolio} className={className}>
      {rows.length === 0 ? (
        <p className={styles.empty}>{t().PORTFOLIO_TEXTS.empty}</p>
      ) : (
        <PortfolioTable rows={rows} totals={totals} />
      )}
    </Panel>
  );
}
