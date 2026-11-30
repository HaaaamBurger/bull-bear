import { describe, expect, it } from 'vitest';
import { EARNINGS_TEMPLATE_ID, type NewsEvent } from '@/game';
import { latestEarningsTones } from './earningsTones';

function buildNews(overrides: Partial<NewsEvent>): NewsEvent {
  return {
    id: 'news-1',
    templateId: EARNINGS_TEMPLATE_ID,
    tone: 'POSITIVE',
    target: { kind: 'COMPANY', companyId: 'acme' },
    impact: 0,
    halfLifeDays: 1,
    publishedMonth: 0,
    publishedDay: 0,
    publishedTick: 0,
    earnings: null,
    ...overrides,
  };
}

describe('latestEarningsTones', () => {
  it('keeps the latest report tone per company', () => {
    const tones = latestEarningsTones([buildNews({ tone: 'POSITIVE' }), buildNews({ tone: 'NEGATIVE' })]);
    expect(tones.get('acme')).toBe('NEGATIVE');
  });

  it('ignores news that are not earnings reports', () => {
    const tones = latestEarningsTones([buildNews({ templateId: 'company-lawsuit' })]);
    expect(tones.size).toBe(0);
  });
});
