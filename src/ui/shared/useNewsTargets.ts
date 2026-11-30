import { useMemo } from 'react';
import { absoluteTick, isCompanyTargeted, TICKS_PER_DAY, type Company, type NewsEvent } from '@/game';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import { selectHighlightedNews } from '@/store/selectors';

function targetedCompanyIds(news: NewsEvent[], companies: Company[]): Set<string> {
  const ids = companies
    .filter((company) =>
      news.some((item) => item.target.kind !== 'MARKET' && isCompanyTargeted(item.target, company)),
    )
    .map((company) => company.id);
  return new Set(ids);
}

export const FRESH_NEWS_DAYS = 3;

export function isFreshNews(news: NewsEvent, nowTick: number): boolean {
  return nowTick - news.publishedTick < FRESH_NEWS_DAYS * TICKS_PER_DAY;
}

export function useNowTick(): number {
  const { month, day, tickInDay } = useActiveGame();
  return absoluteTick({ month, day, tickInDay });
}

export function useFreshNewsCompanyIds(): Set<string> {
  const { news, market } = useActiveGame();
  const nowTick = useNowTick();
  const dayTick = nowTick - (nowTick % TICKS_PER_DAY);
  return useMemo(() => {
    const fresh = news.history.filter((item) => isFreshNews(item, dayTick));
    return targetedCompanyIds(fresh, market.companies);
  }, [news.history, market.companies, dayTick]);
}

export function useHighlightedCompanyIds(): Set<string> {
  const highlighted = useGameStore(selectHighlightedNews);
  const { market } = useActiveGame();
  return useMemo(
    () => (highlighted ? targetedCompanyIds([highlighted], market.companies) : new Set<string>()),
    [highlighted, market.companies],
  );
}
