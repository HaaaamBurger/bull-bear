import { NEWS_EXPIRY_HALF_LIVES, NEWS_INSTANT_REACTION_SHARE, TICKS_PER_DAY } from '../config';
import { sumBy } from '../math';
import type { Company, NewsEvent, NewsTarget, Sector } from '../types';

const HALF = 0.5;

export function newsAgeInTicks(news: NewsEvent, nowTick: number): number {
  return nowTick - news.publishedTick;
}

export function newsDecayPerTick(news: NewsEvent): number {
  return HALF ** (1 / (news.halfLifeDays * TICKS_PER_DAY));
}

export function newsImpactAtTick(news: NewsEvent, nowTick: number): number {
  const age = newsAgeInTicks(news, nowTick);
  if (age < 0) return 0;
  const instantShare = NEWS_INSTANT_REACTION_SHARE[news.tone];
  const instant = age === 0 ? news.impact * instantShare : 0;
  return instant + driftImpactAtAge(news, age, 1 - instantShare);
}

function driftImpactAtAge(news: NewsEvent, age: number, driftShare: number): number {
  const decay = newsDecayPerTick(news);
  return news.impact * driftShare * (1 - decay) * decay ** age;
}

export function isNewsExpired(news: NewsEvent, nowTick: number): boolean {
  return newsAgeInTicks(news, nowTick) > news.halfLifeDays * TICKS_PER_DAY * NEWS_EXPIRY_HALF_LIVES;
}

export function isCompanyTargeted(target: NewsTarget, company: Company): boolean {
  if (target.kind === 'MARKET') return true;
  if (target.kind === 'SECTOR') return target.sectorId === company.sectorId;
  return target.companyId === company.id;
}

export function newsSensitivity(target: NewsTarget, sector: Sector): number {
  return target.kind === 'MARKET' ? sector.phaseSensitivity : 1;
}

export function totalNewsImpactOn(
  company: Company,
  sector: Sector,
  activeNews: NewsEvent[],
  nowTick: number,
): number {
  const relevant = activeNews.filter((news) => isCompanyTargeted(news.target, company));
  return sumBy(relevant, (news) => newsImpactAtTick(news, nowTick) * newsSensitivity(news.target, sector));
}

export function dropExpiredNews(activeNews: NewsEvent[], nowTick: number): NewsEvent[] {
  return activeNews.filter((news) => !isNewsExpired(news, nowTick));
}
