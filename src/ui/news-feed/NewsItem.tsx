import type { NewsTone } from '@/game';
import { Badge } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatShortTradingDate, type ValueTone } from '@/shared/format';
import styles from './NewsFeed.module.css';
import type { NewsFeedEntry } from './useNewsFeed';

const TONE_CLASSES: Record<NewsTone, ValueTone> = { POSITIVE: 'up', NEGATIVE: 'down', NEUTRAL: 'flat' };

type NewsItemProps = {
  entry: NewsFeedEntry;
  onOpen: (entry: NewsFeedEntry) => void;
  onHover: (newsId: string | null) => void;
};

export function NewsItem({ entry, onOpen, onHover }: NewsItemProps) {
  const { news } = entry;
  return (
    <li>
      <button
        type="button"
        className={`${styles.item} ${entry.isFresh ? styles.fresh : ''}`}
        onClick={() => onOpen(entry)}
        onMouseEnter={() => onHover(news.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(news.id)}
        onBlur={() => onHover(null)}
      >
        <span className={`${styles.icon} ${TONE_CLASSES[news.tone]}`}>{t().NEWS_TONE_ICONS[news.tone]}</span>
        <span className={styles.meta}>
          {formatShortTradingDate(news.publishedMonth, news.publishedDay)}
          <Badge tone="info">{entry.targetLabel}</Badge>
          {entry.isEarnings && <Badge tone="accent">{t().NEWS_TEXTS.earnings}</Badge>}
        </span>
        <span className={styles.headline}>{entry.headline}</span>
      </button>
    </li>
  );
}
