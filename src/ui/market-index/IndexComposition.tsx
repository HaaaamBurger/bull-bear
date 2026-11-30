import { t } from '@/shared/i18n';
import { formatPercent, formatSignedPercent, toneOf } from '@/shared/format';
import { useGameStore } from '@/store/game.store';
import styles from './MarketIndex.module.css';
import { useIndexComposition } from './useIndexComposition';

const FULL_WIDTH_PERCENT = 100;
const BAR_SCALE = 2;

export function IndexComposition() {
  const rows = useIndexComposition();
  const selectCompany = useGameStore((state) => state.selectCompany);

  return (
    <section>
      <h3 className={styles.compositionTitle}>{t().INDEX_TEXTS.composition}</h3>
      <table className={styles.composition}>
        <thead>
          <tr>
            <th>{t().INDEX_TEXTS.company}</th>
            <th>{t().INDEX_TEXTS.weight}</th>
            <th className={styles.numeric}>{t().INDEX_TEXTS.companyDay}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.companyId} onClick={() => selectCompany(row.companyId)}>
              <td className={styles.tickerCell}>{row.ticker}</td>
              <td>
                <div className={styles.weightCell}>
                  <span
                    className={styles.weightBar}
                    style={{
                      width: `${Math.min(FULL_WIDTH_PERCENT, row.weight * FULL_WIDTH_PERCENT * BAR_SCALE)}%`,
                    }}
                  />
                  {formatPercent(row.weight)}
                </div>
              </td>
              <td className={`${styles.numeric} ${toneOf(row.dayChange)}`}>
                {formatSignedPercent(row.dayChange)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
