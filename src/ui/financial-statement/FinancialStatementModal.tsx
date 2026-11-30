import { Modal } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useGameStore } from '@/store/game.store';
import { useActiveGame, useFinancialSummary } from '@/store/hooks';
import styles from './FinancialStatement.module.css';
import { LiabilityList } from './LiabilityList';
import { StatementSection } from './StatementSection';
import { StatementTotals } from './StatementTotals';
import { useStatementSections } from './useStatementSections';

export function FinancialStatementModal() {
  const { player } = useActiveGame();
  const summary = useFinancialSummary();
  const sections = useStatementSections();
  const setStatementOpen = useGameStore((state) => state.setStatementOpen);
  const repay = useGameStore((state) => state.repayLiability);
  const lastError = useGameStore((state) => state.lastError);
  const assetsTotal = player.cash + summary.portfolioValue + summary.otherAssetsValue;

  return (
    <Modal title={t().PANEL_TITLES.statement} onClose={() => setStatementOpen(false)} isWide>
      <div className={styles.sections}>
        <StatementSection
          title={t().STATEMENT_TEXTS.income}
          rows={sections.income}
          totalLabel={t().STATEMENT_TEXTS.totalIncome}
          total={summary.totalIncome}
        />
        <StatementSection
          title={t().STATEMENT_TEXTS.expenses}
          rows={sections.expenses}
          totalLabel={t().STATEMENT_TEXTS.totalExpenses}
          total={summary.totalExpenses}
        />
        <StatementSection
          title={t().STATEMENT_TEXTS.assets}
          rows={sections.assets}
          totalLabel={t().STATEMENT_TEXTS.assets}
          total={assetsTotal}
        />
        <LiabilityList
          liabilities={player.liabilities}
          cash={player.cash}
          total={summary.totalLiabilities}
          onRepay={repay}
        />
      </div>
      {lastError && <p className="down">{t().ERROR_TEXTS[lastError]}</p>}
      <StatementTotals />
    </Modal>
  );
}
