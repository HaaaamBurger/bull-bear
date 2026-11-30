import { EARNINGS_TEMPLATE_ID, type NewsEvent, type NewsTone } from '@/game';

export const EARNINGS_TONE_CLASS_KEYS: Record<NewsTone, 'earningsBeat' | 'earningsMiss' | 'earningsInline'> =
  {
    POSITIVE: 'earningsBeat',
    NEGATIVE: 'earningsMiss',
    NEUTRAL: 'earningsInline',
  };

export function isEarningsNews(news: NewsEvent): boolean {
  return news.templateId === EARNINGS_TEMPLATE_ID;
}

export function latestEarningsTones(news: NewsEvent[]): Map<string, NewsTone> {
  const tones = new Map<string, NewsTone>();
  news.filter(isEarningsNews).forEach((item) => {
    if (item.target.kind === 'COMPANY') tones.set(item.target.companyId, item.tone);
  });
  return tones;
}
