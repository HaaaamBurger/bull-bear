import type { Company, PriceDriver } from '@/game';
import { t } from '@/shared/i18n';
import { formatSignedPercent, toneOf } from '@/shared/format';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import { newsHeadline } from '../shared/catalogTexts';
import styles from './CompanyPanel.module.css';
import { usePriceDrivers } from './usePriceDrivers';

type PriceDriversProps = { company: Company };

function driverLabel(driver: PriceDriver, companies: Company[]): string {
  const texts = t().DRIVER_TEXTS;
  switch (driver.kind) {
    case 'NEWS':
      return newsHeadline(driver.news, companies);
    case 'PHASE':
      return texts.phase(t().PHASE_LABELS[driver.phase]);
    case 'VALUATION':
      return driver.effect > 0 ? texts.undervalued : texts.overvalued;
    case 'NOISE':
      return texts.noise;
  }
}

export function PriceDrivers({ company }: PriceDriversProps) {
  const { market } = useActiveGame();
  const highlightNews = useGameStore((state) => state.highlightNews);
  const { change, days, drivers } = usePriceDrivers(company);
  const texts = t().DRIVER_TEXTS;

  return (
    <section className={styles.drivers}>
      <h3 className={styles.driversTitle}>
        {texts.title(days)}: <span className={toneOf(change)}>{formatSignedPercent(change)}</span>
      </h3>
      {drivers.length === 0 && <p className={styles.driverQuiet}>{texts.quiet}</p>}
      <ol className={styles.driverList}>
        {drivers.map((driver) => (
          <li
            key={driver.kind === 'NEWS' ? driver.news.id : driver.kind}
            className={styles.driver}
            onMouseEnter={() => driver.kind === 'NEWS' && highlightNews(driver.news.id)}
            onMouseLeave={() => highlightNews(null)}
          >
            <span className={styles.driverLabel}>{driverLabel(driver, market.companies)}</span>
            <span className={`${styles.driverEffect} ${toneOf(driver.effect)}`}>
              {formatSignedPercent(driver.effect)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
