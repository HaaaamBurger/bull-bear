import { describe, expect, it } from 'vitest';
import { INDEX_BASE_VALUE } from '../config';
import { buildCompany } from '../testing/fixtures';
import { createMarketIndex, indexWeights, updateMarketIndex } from './market-index';

const CLOCK = { month: 0, day: 0, tickInDay: 0 };
const big = buildCompany({ id: 'big', price: 100, sharesOutstanding: 3_000 });
const small = buildCompany({ id: 'small', price: 100, sharesOutstanding: 1_000 });

describe('market index', () => {
  it('starts at the base value', () => {
    expect(createMarketIndex([big, small]).value).toBe(INDEX_BASE_VALUE);
  });

  it('weights moves by market cap', () => {
    const index = createMarketIndex([big, small]);
    const bigDoubled = updateMarketIndex(index, [{ ...big, price: 200 }, small], CLOCK);
    const smallDoubled = updateMarketIndex(index, [big, { ...small, price: 200 }], CLOCK);
    expect(bigDoubled.value).toBe(INDEX_BASE_VALUE * 1.75);
    expect(smallDoubled.value).toBe(INDEX_BASE_VALUE * 1.25);
  });

  it('records daily candles', () => {
    const index = updateMarketIndex(createMarketIndex([big, small]), [{ ...big, price: 110 }, small], CLOCK);
    expect(index.history).toEqual([{ month: 0, day: 0, open: 1000, close: 1075, high: 1075, low: 1000 }]);
  });

  it('reports weights that sum to one, largest first', () => {
    const weights = indexWeights([small, big]);
    expect(weights.map((weight) => weight.companyId)).toEqual(['big', 'small']);
    expect(weights[0]!.weight + weights[1]!.weight).toBeCloseTo(1);
  });
});
