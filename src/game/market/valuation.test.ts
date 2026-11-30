import { describe, expect, it } from 'vitest';
import { DAYS_PER_MONTH, EARNINGS_DAY, EARNINGS_INTERVAL_MONTHS, NEUTRAL_INTEREST_RATE } from '../config';
import { buildCompany, buildSector } from '../testing/fixtures';
import { analyzeCompany, daysToEarnings, fairValue, interestRateFactor, valuationOf } from './valuation';

describe('valuation', () => {
  it('lowers fair value in a crash and raises it for growth', () => {
    const sector = buildSector({ fairPE: 10 });
    const company = buildCompany({ eps: 10, epsGrowth: 0 });
    expect(fairValue(company, sector, 'STABLE')).toBeCloseTo(100);
    expect(fairValue(company, sector, 'CRASH')).toBeLessThan(100);
    expect(fairValue({ ...company, epsGrowth: 0.2 }, sector, 'STABLE')).toBeGreaterThan(100);
  });

  it('classifies P/E against the normal level', () => {
    expect(valuationOf(7, 10)).toBe('CHEAP');
    expect(valuationOf(10, 10)).toBe('FAIR');
    expect(valuationOf(13, 10)).toBe('EXPENSIVE');
  });

  it('counts trading days to the next earnings report', () => {
    const company = buildCompany({ earningsMonthOffset: 1 });
    expect(daysToEarnings(company, { month: 1, day: 0, tickInDay: 0 })).toBe(EARNINGS_DAY);
    expect(daysToEarnings(company, { month: 1, day: EARNINGS_DAY + 1, tickInDay: 0 })).toBe(
      EARNINGS_INTERVAL_MONTHS * DAYS_PER_MONTH - 1,
    );
    expect(daysToEarnings(company, { month: -2, day: 0, tickInDay: 0 })).toBe(EARNINGS_DAY);
  });

  it('derives dividend yield from earnings, so a cheaper price means a higher yield', () => {
    const sector = buildSector();
    const clock = { month: 0, day: 0, tickInDay: 0 };
    const expensive = analyzeCompany(buildCompany({ price: 100 }), sector, clock);
    const cheap = analyzeCompany(buildCompany({ price: 50 }), sector, clock);
    expect(expensive.dividendYield).toBeCloseTo(0.06);
    expect(cheap.dividendYield).toBeCloseTo(0.12);
    expect(cheap.valuation).toBe('CHEAP');
  });
});

describe('interest rate effect', () => {
  const sector = buildSector({ fairPE: 10 });

  it('lowers fair value when rates are above neutral', () => {
    const company = buildCompany({ eps: 10, epsGrowth: 0 });
    expect(fairValue(company, sector, 'STABLE', NEUTRAL_INTEREST_RATE)).toBeCloseTo(100);
    expect(fairValue(company, sector, 'STABLE', NEUTRAL_INTEREST_RATE + 0.03)).toBeLessThan(100);
    expect(fairValue(company, sector, 'STABLE', NEUTRAL_INTEREST_RATE - 0.02)).toBeGreaterThan(100);
  });

  it('hits indebted companies harder', () => {
    const highRate = NEUTRAL_INTEREST_RATE + 0.03;
    const lowDebt = interestRateFactor(buildCompany({ debtLevel: 'LOW' }), highRate);
    const highDebt = interestRateFactor(buildCompany({ debtLevel: 'HIGH' }), highRate);
    expect(highDebt).toBeLessThan(lowDebt);
  });
});
