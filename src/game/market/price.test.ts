import { describe, expect, it } from 'vitest';
import { MIN_PRICE } from '../config';
import { createRng } from '../random/rng';
import { buildCompany, buildSector } from '../testing/fixtures';
import { appendTickToHistory, expectedTickChange, nextTickPrice } from './price';

const SAMPLE_SIZE = 2000;
const sector = buildSector();

describe('tick price movement', () => {
  it('never drops below MIN_PRICE', () => {
    const rng = createRng(1);
    let company = buildCompany({ price: 1.2, eps: 0.1 });
    for (let i = 0; i < SAMPLE_SIZE; i += 1) {
      company = {
        ...company,
        price: nextTickPrice({ company, sector, phase: 'CRASH', newsImpact: -0.05 }, rng),
      };
      expect(company.price).toBeGreaterThanOrEqual(MIN_PRICE);
    }
  });

  it('pulls overpriced stocks down and underpriced stocks up', () => {
    const fair = buildCompany({ price: 100 });
    const input = { sector, phase: 'STABLE' as const, newsImpact: 0 };
    const overpriced = expectedTickChange({ ...input, company: { ...fair, price: 200 } });
    const underpriced = expectedTickChange({ ...input, company: { ...fair, price: 50 } });
    expect(overpriced).toBeLessThan(0);
    expect(underpriced).toBeGreaterThan(0);
  });

  it('makes the phase drive the trend', () => {
    const company = buildCompany();
    const changeIn = (phase: 'BOOM' | 'STABLE' | 'RECESSION' | 'CRASH') =>
      expectedTickChange({ company, sector, phase, newsImpact: 0 });
    expect(changeIn('BOOM')).toBeGreaterThan(changeIn('STABLE'));
    expect(changeIn('STABLE')).toBeGreaterThan(changeIn('RECESSION'));
    expect(changeIn('RECESSION')).toBeGreaterThan(changeIn('CRASH'));
  });

  it('opens a candle on the first tick of a day and extends it afterwards', () => {
    const wick = 0.001;
    const opened = appendTickToHistory([], {
      clock: { month: 0, day: 0, tickInDay: 0 },
      previousPrice: 100,
      price: 101,
      wick,
    });
    const extended = appendTickToHistory(opened, {
      clock: { month: 0, day: 0, tickInDay: 1 },
      previousPrice: 101,
      price: 97,
      wick,
    });
    const nextDay = appendTickToHistory(extended, {
      clock: { month: 0, day: 1, tickInDay: 0 },
      previousPrice: 97,
      price: 98,
      wick,
    });
    expect(extended).toHaveLength(1);
    expect(extended[0]).toMatchObject({ open: 100, close: 97 });
    expect(extended[0]!.high).toBeGreaterThanOrEqual(101);
    expect(extended[0]!.low).toBeLessThanOrEqual(97);
    expect(nextDay).toHaveLength(2);
    expect(nextDay[1]).toMatchObject({ day: 1, open: 97, close: 98 });
  });
});
