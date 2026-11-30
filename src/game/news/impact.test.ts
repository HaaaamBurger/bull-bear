import { describe, expect, it } from 'vitest';
import { buildCompany, buildSector } from '../testing/fixtures';
import type { NewsEvent } from '../types';
import { dropExpiredNews, newsImpactAtTick, totalNewsImpactOn } from './impact';

const LONG_HORIZON_TICKS = 2000;

function buildNews(overrides: Partial<NewsEvent> = {}): NewsEvent {
  return {
    id: 'n1',
    templateId: 't1',
    tone: 'POSITIVE',
    target: { kind: 'MARKET' },
    impact: 0.1,
    halfLifeDays: 3,
    publishedMonth: 0,
    publishedDay: 0,
    publishedTick: 100,
    earnings: null,
    ...overrides,
  };
}

describe('news impact', () => {
  it('reacts strongest right away and fades', () => {
    const news = buildNews();
    expect(newsImpactAtTick(news, 99)).toBe(0);
    expect(newsImpactAtTick(news, 100)).toBeGreaterThan(newsImpactAtTick(news, 110));
  });

  it('adds up to the full impact over time', () => {
    const news = buildNews();
    const total = Array.from({ length: LONG_HORIZON_TICKS }, (_, offset) =>
      newsImpactAtTick(news, 100 + offset),
    ).reduce((sum, value) => sum + value, 0);
    expect(total).toBeCloseTo(0.1, 3);
  });

  it('applies only to targeted companies', () => {
    const company = buildCompany({ id: 'acme', sectorId: 'tech' });
    const news = [
      buildNews({ id: 'a', target: { kind: 'COMPANY', companyId: 'acme' } }),
      buildNews({ id: 'b', target: { kind: 'COMPANY', companyId: 'other' } }),
      buildNews({ id: 'c', target: { kind: 'SECTOR', sectorId: 'banks' } }),
    ];
    expect(totalNewsImpactOn(company, buildSector(), news, 100)).toBeCloseTo(newsImpactAtTick(news[0]!, 100));
  });

  it('moves the price right away when the news breaks', () => {
    const news = buildNews({ tone: 'NEGATIVE', impact: -0.1 });
    expect(newsImpactAtTick(news, 100)).toBeLessThan(-0.05);
  });

  it('hits high-beta sectors harder on market-wide news', () => {
    const company = buildCompany();
    const news = [buildNews()];
    const calm = totalNewsImpactOn(company, buildSector({ phaseSensitivity: 0.5 }), news, 100);
    const jumpy = totalNewsImpactOn(company, buildSector({ phaseSensitivity: 1.5 }), news, 100);
    expect(jumpy).toBeCloseTo(calm * 3);
  });

  it('drops long-faded news', () => {
    const news = [
      buildNews({ id: 'old', publishedTick: 0, halfLifeDays: 1 }),
      buildNews({ id: 'fresh', publishedTick: 190 }),
    ];
    expect(dropExpiredNews(news, 200).map((item) => item.id)).toEqual(['fresh']);
  });
});
