import { useMemo } from 'react';
import { dayChange, type Company } from '@/game';
import { Sparkline } from '@/shared/components';
import { formatPrice, formatSignedPercent, toneOf } from '@/shared/format';
import styles from './CompanyList.module.css';
import { COMPANY_LIST_TEXTS, SPARKLINE_DAYS } from './companyList.constants';

export type CompanyRowFlags = {
  isSelected: boolean;
  isHighlighted: boolean;
  isInFreshNews: boolean;
  ownedQuantity: number;
};

type CompanyRowProps = {
  company: Company;
  flags: CompanyRowFlags;
  onSelect: (companyId: string) => void;
};

function rowClassName(flags: CompanyRowFlags): string {
  const classes = [styles.row];
  if (flags.isSelected) classes.push(styles.selected);
  if (flags.isHighlighted) classes.push(styles.highlighted);
  return classes.join(' ');
}

export function CompanyRow({ company, flags, onSelect }: CompanyRowProps) {
  const change = dayChange(company);
  const closes = useMemo(
    () => company.history.slice(-SPARKLINE_DAYS).map((candle) => candle.close),
    [company.history],
  );
  const isRising = (closes.at(-1) ?? 0) >= (closes[0] ?? 0);

  return (
    <li>
      <button type="button" className={rowClassName(flags)} onClick={() => onSelect(company.id)}>
        <span className={styles.ticker}>
          {company.ticker}
          {flags.isInFreshNews && (
            <span className={styles.newsMark} title={COMPANY_LIST_TEXTS.inNews}>
              {COMPANY_LIST_TEXTS.newsMark}
            </span>
          )}
        </span>
        <Sparkline values={closes} isRising={isRising} />
        <span className={styles.price}>{formatPrice(company.price)}</span>
        <span className={styles.meta}>
          {flags.ownedQuantity > 0 ? `${COMPANY_LIST_TEXTS.owned} ${flags.ownedQuantity}` : company.name}
        </span>
        <span />
        <span className={`${styles.change} ${toneOf(change)}`}>{formatSignedPercent(change)}</span>
      </button>
    </li>
  );
}
