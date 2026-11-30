import type { NewsTone } from '@/game';
import { Badge } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatShortTradingDate, type ValueTone } from '@/shared/format';
import { EARNINGS_TONE_CLASS_KEYS } from '../shared/earningsTones';
import styles from './NewsFeed.module.css';
import type { NewsFeedEntry } from './useNewsFeed';

const TONE_CLASSES: Record<NewsTone, ValueTone> = { POSITIVE: 'up', NEGATIVE: 'down', NEUTRAL: 'flat' };

type NewsItemProps = {
  entry: NewsFeedEntry;
  onOpen: (entry: NewsFeedEntry) => void;
  onHover: (newsId: string | null) => void;
};

function itemClassName({ news, isFresh, isEarnings }: NewsFeedEntry): string {
  const classes = [styles.item];
  if (isFresh) classes.push(styles.fresh);
  if (isEarnings) classes.push(styles[EARNINGS_TONE_CLASS_KEYS[news.tone]]);
  return classes.join(' ');
}

export function NewsItem({ entry, onOpen, onHover }: NewsItemProps) {
  const { news } = entry;
  return (
    <li>
      <button
        type="button"
        className={itemClassName(entry)}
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
