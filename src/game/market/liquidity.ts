import { DAILY_TURNOVER, MAX_PRICE_IMPACT, MIN_PRICE, PRICE_IMPACT_COEFFICIENT } from '../config';
import { roundMoney } from '../math';
import type { Company } from '../types';

export type TradeSide = 'BUY' | 'SELL';

const SIDE_DIRECTION: Record<TradeSide, number> = { BUY: 1, SELL: -1 };
const AVERAGE_FILL_SHARE = 0.5;

export function dailyVolume(company: Pick<Company, 'sharesOutstanding'>): number {
  return company.sharesOutstanding * DAILY_TURNOVER;
}

// Square-root market impact: cost grows with the square root of the order's share of daily volume.
export function priceImpact(quantity: number, volume: number): number {
  if (!Number.isFinite(volume) || volume <= 0 || quantity <= 0) return 0;
  return Math.min(MAX_PRICE_IMPACT, PRICE_IMPACT_COEFFICIENT * Math.sqrt(quantity / volume));
}

export function priceAfterTrade(price: number, impact: number, side: TradeSide): number {
  return Math.max(MIN_PRICE, roundMoney(price * (1 + SIDE_DIRECTION[side] * impact)));
}

export function averageFillPrice(price: number, impact: number, side: TradeSide): number {
  return price * (1 + SIDE_DIRECTION[side] * impact * AVERAGE_FILL_SHARE);
}

export function applyPriceImpact(company: Company, price: number): Company {
  const last = company.history.at(-1);
  if (!last) return { ...company, price };
  const candle = { ...last, close: price, high: Math.max(last.high, price), low: Math.min(last.low, price) };
  return { ...company, price, history: [...company.history.slice(0, -1), candle] };
}
