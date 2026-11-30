import { dayChange, type Company } from '@/game';
import { Badge } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatPrice, formatSignedPercent, toneOf } from '@/shared/format';
import styles from './CompanyPanel.module.css';
import { usePriceDirection } from './usePriceDirection';
import { companyDescription } from '../shared/catalogTexts';

const DIRECTION_ARROWS = { up: '▲', down: '▼' } as const;

type CompanyHeaderProps = {
  company: Company;
  sectorName: string;
};

export function CompanyHeader({ company, sectorName }: CompanyHeaderProps) {
  const change = dayChange(company);
  const { direction, key } = usePriceDirection(company.price, company.id);
  const flashClass = direction ? styles[direction === 'up' ? 'flashUp' : 'flashDown'] : '';
  return (
    <div className={styles.header}>
      <div>
        <h2 className={styles.ticker}>
          {company.ticker} <span className={styles.name}>{company.name}</span>
        </h2>
        <div className={styles.description}>
          <Badge tone="info">{sectorName}</Badge> {companyDescription(company.id)}
        </div>
      </div>
      <div className={styles.priceBlock}>
        <div key={key} className={`${styles.price} ${flashClass}`}>
          {direction && <span className={styles.arrow}>{DIRECTION_ARROWS[direction]}</span>}
          {formatPrice(company.price)}
        </div>
        <div className={`${styles.change} ${toneOf(change)}`}>
          {formatSignedPercent(change)} {t().COMPANY_TEXTS.dayChange}
        </div>
      </div>
    </div>
  );
}
