import { findSector, type Company } from '@/game';
import { useCatalog } from '@/store/hooks';
import { BoardSection } from './BoardSection';
import { buildVerdict } from './buildVerdict';
import { CompanyFundamentals } from './CompanyFundamentals';
import { CompanyHeader } from './CompanyHeader';
import { CompanyIntel } from './CompanyIntel';
import styles from './CompanyPanel.module.css';
import { CompanyVerdict } from './CompanyVerdict';
import { PositionBar } from './PositionBar';
import { PriceChart } from './PriceChart';
import { PriceDrivers } from './PriceDrivers';
import { useCompanyAnalysis } from './useCompanyAnalysis';
import { useInstrumentPosition } from './useCompanyPosition';
import { sectorName } from '../shared/catalogTexts';

type CompanyContentProps = { company: Company };

export function CompanyContent({ company }: CompanyContentProps) {
  const { sectors } = useCatalog();
  const analysis = useCompanyAnalysis(company);
  const position = useInstrumentPosition(company.id);
  const chartData = {
    companyId: company.id,
    candles: company.history,
    averagePrice: position?.averagePrice ?? null,
  };

  return (
    <div className={styles.content}>
      <CompanyHeader company={company} sectorName={sectorName(findSector(sectors, company.sectorId).id)} />
      <CompanyVerdict tags={buildVerdict(company, analysis)} />
      <CompanyIntel companyId={company.id} />
      <PriceChart data={chartData} />
      <PriceDrivers company={company} />
      <PositionBar companyId={company.id} position={position} />
      <BoardSection company={company} />
      <CompanyFundamentals company={company} analysis={analysis} />
    </div>
  );
}
