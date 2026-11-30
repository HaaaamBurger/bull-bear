import type { Company, Sector } from '@/game';
import styles from './CompanyList.module.css';
import { CompanyRow, type CompanyRowFlags } from './CompanyRow';
import { sectorName } from '../shared/catalogTexts';

type SectorGroupProps = {
  sector: Sector;
  companies: Company[];
  flagsOf: (company: Company) => CompanyRowFlags;
  onSelect: (companyId: string) => void;
};

export function SectorGroup({ sector, companies, flagsOf, onSelect }: SectorGroupProps) {
  return (
    <div className={styles.group}>
      <h3 className={styles.sectorName}>{sectorName(sector.id)}</h3>
      <ul className={styles.list}>
        {companies.map((company) => (
          <CompanyRow key={company.id} company={company} flags={flagsOf(company)} onSelect={onSelect} />
        ))}
      </ul>
    </div>
  );
}
