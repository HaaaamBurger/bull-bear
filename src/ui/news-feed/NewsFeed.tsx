import { Panel } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useGameStore } from '@/store/game.store';
import styles from './NewsFeed.module.css';
import { NewsItem } from './NewsItem';
import { useNewsFeed, type NewsFeedEntry } from './useNewsFeed';

type NewsFeedProps = { className?: string };

export function NewsFeed({ className }: NewsFeedProps) {
  const entries = useNewsFeed();
  const selectCompany = useGameStore((state) => state.selectCompany);
  const highlightNews = useGameStore((state) => state.highlightNews);

  const handleOpen = (entry: NewsFeedEntry) => {
    if (entry.companyIdToOpen) selectCompany(entry.companyIdToOpen);
  };

  return (
    <Panel title={t().PANEL_TITLES.news} icon={t().PANEL_ICONS.news} className={className}>
      {entries.length === 0 && <p className={styles.empty}>{t().NEWS_TEXTS.empty}</p>}
      <ul className={styles.list}>
        {entries.map((entry) => (
          <NewsItem key={entry.news.id} entry={entry} onOpen={handleOpen} onHover={highlightNews} />
        ))}
      </ul>
    </Panel>
  );
}
