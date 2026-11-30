import { INDEX_BASE_VALUE, INDEX_WICK } from '../config';
import { roundMoney, sumBy } from '../math';
import type { Company, GameClock, MarketIndex } from '../types';
import { appendTickToHistory } from './price';

export type IndexWeight = {
  companyId: string;
  weight: number;
};

export function totalMarketCap(companies: Company[]): number {
  return sumBy(companies, (company) => company.price * company.sharesOutstanding);
}

export function createMarketIndex(companies: Company[]): MarketIndex {
  return { value: INDEX_BASE_VALUE, divisor: totalMarketCap(companies) / INDEX_BASE_VALUE, history: [] };
}

export function updateMarketIndex(index: MarketIndex, companies: Company[], clock: GameClock): MarketIndex {
  const value = roundMoney(totalMarketCap(companies) / index.divisor);
  const tick = { clock, previousPrice: index.value, price: value, wick: INDEX_WICK };
  return { ...index, value, history: appendTickToHistory(index.history, tick) };
}

export function indexWeights(companies: Company[]): IndexWeight[] {
  const total = totalMarketCap(companies);
  return companies
    .map((company) => ({
      companyId: company.id,
      weight: (company.price * company.sharesOutstanding) / total,
    }))
    .sort((left, right) => right.weight - left.weight);
}
