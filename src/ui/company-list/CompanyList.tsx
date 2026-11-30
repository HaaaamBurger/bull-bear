import { Panel } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useGameStore } from '@/store/game.store';
import { IndexRow } from '../market-index/IndexRow';
import { SectorGroup } from './SectorGroup';
import { useCompanyGroups } from './useCompanyGroups';
import { useCompanyRowFlags } from './useCompanyRowFlags';

type CompanyListProps = { className?: string };

export function CompanyList({ className }: CompanyListProps) {
  const groups = useCompanyGroups();
  const flagsOf = useCompanyRowFlags();
  const selectCompany = useGameStore((state) => state.selectCompany);

  return (
    <Panel title={t().PANEL_TITLES.companies} icon={t().PANEL_ICONS.companies} className={className}>
      <IndexRow />
      {groups.map(({ sector, companies }) => (
        <SectorGroup
          key={sector.id}
          sector={sector}
          companies={companies}
          flagsOf={flagsOf}
          onSelect={selectCompany}
        />
      ))}
    </Panel>
  );
}
