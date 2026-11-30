import type { NewsTone } from '@/game';
import { t } from '@/shared/i18n';
import { EARNINGS_TONE_CLASS_KEYS } from '../shared/earningsTones';
import styles from './CompanyList.module.css';

type EarningsMarkProps = {
  tone: NewsTone;
};

export function EarningsMark({ tone }: EarningsMarkProps) {
  return (
    <span className={`${styles.earningsMark} ${styles[EARNINGS_TONE_CLASS_KEYS[tone]]}`}>
      {t().NEWS_TEXTS.earnings} {t().NEWS_TONE_ICONS[tone]}
    </span>
  );
}
