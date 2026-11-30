import { useMemo } from 'react';
import {
  absoluteTick,
  isCompanyTargeted,
  TICKS_PER_DAY,
  type Company,
  type NewsEvent,
  type NewsTone,
} from '@/game';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import { selectHighlightedNews } from '@/store/selectors';
import { latestEarningsTones } from './earningsTones';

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

function useFreshNews(): NewsEvent[] {
  const { news } = useActiveGame();
  const nowTick = useNowTick();
  const dayTick = nowTick - (nowTick % TICKS_PER_DAY);
  return useMemo(() => news.history.filter((item) => isFreshNews(item, dayTick)), [news.history, dayTick]);
}

export function useFreshNewsCompanyIds(): Set<string> {
  const { market } = useActiveGame();
  const fresh = useFreshNews();
  return useMemo(() => targetedCompanyIds(fresh, market.companies), [fresh, market.companies]);
}

export function useFreshEarningsTones(): Map<string, NewsTone> {
  const fresh = useFreshNews();
  return useMemo(() => latestEarningsTones(fresh), [fresh]);
}

export function useHighlightedCompanyIds(): Set<string> {
  const highlighted = useGameStore(selectHighlightedNews);
  const { market } = useActiveGame();
  return useMemo(
    () => (highlighted ? targetedCompanyIds([highlighted], market.companies) : new Set<string>()),
    [highlighted, market.companies],
  );
}
