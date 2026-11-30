import { Panel } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useGameStore } from '@/store/game.store';
import { selectIsIndexSelected, selectSelectedCompany } from '@/store/selectors';
import { IndexContent } from '../market-index/IndexContent';
import { CompanyContent } from './CompanyContent';
import styles from './CompanyPanel.module.css';

type CompanyPanelProps = { className?: string };

function SelectionBody() {
  const company = useGameStore(selectSelectedCompany);
  const isIndexSelected = useGameStore(selectIsIndexSelected);
  if (isIndexSelected) return <IndexContent />;
  if (company) return <CompanyContent company={company} />;
  return <p className={styles.empty}>{t().COMPANY_TEXTS.noSelection}</p>;
}

export function CompanyPanel({ className }: CompanyPanelProps) {
  const isIndexSelected = useGameStore(selectIsIndexSelected);
  return (
    <Panel
      title={isIndexSelected ? t().INDEX_TEXTS.panelTitle : t().PANEL_TITLES.company}
      icon={isIndexSelected ? t().PANEL_ICONS.index : t().PANEL_ICONS.company}
      className={className}
    >
      <SelectionBody />
    </Panel>
  );
}
