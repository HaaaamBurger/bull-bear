import { useMemo } from 'react';
import type { Company, NewsEvent, NewsTarget } from '@/game';
import { t } from '@/shared/i18n';
import { useActiveGame } from '@/store/hooks';
import { isEarningsNews } from '../shared/earningsTones';
import { isFreshNews, useNowTick } from '../shared/useNewsTargets';
import { NEWS_FEED_LIMIT } from './newsFeed.constants';
import { newsHeadline, sectorName } from '../shared/catalogTexts';

export type NewsFeedEntry = {
  news: NewsEvent;
  targetLabel: string;
  headline: string;
  isFresh: boolean;
  isEarnings: boolean;
  companyIdToOpen: string | null;
};

function targetLabelOf(target: NewsTarget, companies: Company[]): string {
  if (target.kind === 'COMPANY')
    return companies.find((company) => company.id === target.companyId)?.ticker ?? '';
  if (target.kind === 'SECTOR') return sectorName(target.sectorId);
  return t().NEWS_TEXTS.market;
}

function companyToOpen(target: NewsTarget, companies: Company[]): string | null {
  if (target.kind === 'COMPANY') return target.companyId;
  if (target.kind === 'SECTOR')
    return companies.find((company) => company.sectorId === target.sectorId)?.id ?? null;
  return null;
}

export function useNewsFeed(): NewsFeedEntry[] {
  const { news, market, month } = useActiveGame();
  const nowTick = useNowTick();

  return useMemo(
    () =>
      news.history
        .filter((item) => item.publishedMonth === month)
        .slice(-NEWS_FEED_LIMIT)
        .reverse()
        .map((item) => ({
          news: item,
          targetLabel: targetLabelOf(item.target, market.companies),
          headline: newsHeadline(item, market.companies),
          isFresh: isFreshNews(item, nowTick),
          isEarnings: isEarningsNews(item),
          companyIdToOpen: companyToOpen(item.target, market.companies),
        })),
    [news.history, market.companies, nowTick, month],
  );
}
