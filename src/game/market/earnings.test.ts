import { describe, expect, it } from 'vitest';
import { EARNINGS_DAY } from '../config';
import { average } from '../math';
import { createRng } from '../random/rng';
import { buildCompany, buildSector } from '../testing/fixtures';
import type { MarketPhase } from '../types';
import { buildEarningsNews, isEarningsDue, reportEarnings } from './earnings';

const SAMPLE_SIZE = 500;

function averageEpsAfterReport(phase: MarketPhase): number {
  const rng = createRng(4);
  const company = buildCompany({ eps: 10, debtLevel: 'HIGH' });
  const sector = buildSector();
  return average(
    Array.from(
      { length: SAMPLE_SIZE },
      () => reportEarnings({ company, sector, phase, month: 0 }, rng).company.eps,
    ),
  );
}

describe('earnings', () => {
  it('is due only on the report day of report months, including history months', () => {
    const company = buildCompany({ earningsMonthOffset: 1 });
    expect(isEarningsDue(company, { month: 4, day: EARNINGS_DAY, tickInDay: 0 })).toBe(true);
    expect(isEarningsDue(company, { month: -2, day: EARNINGS_DAY, tickInDay: 0 })).toBe(true);
    expect(isEarningsDue(company, { month: 4, day: EARNINGS_DAY, tickInDay: 1 })).toBe(false);
    expect(isEarningsDue(company, { month: 5, day: EARNINGS_DAY, tickInDay: 0 })).toBe(false);
  });

  it('hurts indebted companies in a crash', () => {
    expect(averageEpsAfterReport('CRASH')).toBeLessThan(averageEpsAfterReport('STABLE'));
    expect(averageEpsAfterReport('BOOM')).toBeGreaterThan(averageEpsAfterReport('STABLE'));
  });

  it('turns the surprise into news with a matching tone', () => {
    const company = buildCompany({ lastEarnings: { month: 0, eps: 11, expectedEps: 10 }, eps: 11 });
    const news = buildEarningsNews({
      outcome: { company, surprise: 0.1 },
      clock: { month: 0, day: EARNINGS_DAY, tickInDay: 0 },
      nowTick: 40,
      sequence: 7,
    });
    expect(news.tone).toBe('POSITIVE');
    expect(news.impact).toBeGreaterThan(0);
    expect(news.earnings).toEqual({ eps: 11, expectedEps: 10 });
  });
});
