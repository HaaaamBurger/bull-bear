import {
  INTRADAY_WICK_SPREAD,
  MAX_HISTORY_CANDLES,
  MEAN_REVERSION_PER_MONTH,
  MIN_PRICE,
  PHASE_MOMENTUM,
  PHASE_VOLATILITY_MULTIPLIER,
  TICKS_PER_MONTH,
} from '../config';
import { isFirstTickOfDay } from '../clock';
import { roundMoney } from '../math';
import type { Rng } from '../random/rng';
import type { Company, GameClock, MarketPhase, PriceCandle, Sector } from '../types';
import { fairValue } from './valuation';

export type TickPriceInput = {
  company: Company;
  sector: Sector;
  phase: MarketPhase;
  interestRate?: number;
  newsImpact: number;
};

export function expectedTickChange(input: TickPriceInput): number {
  const { company, sector, phase, interestRate, newsImpact } = input;
  const fair = fairValue(company, sector, phase, interestRate);
  const valuationPull = MEAN_REVERSION_PER_MONTH * Math.log(fair / company.price);
  const momentum = PHASE_MOMENTUM[phase] * sector.phaseSensitivity;
  return (valuationPull + momentum) / TICKS_PER_MONTH + newsImpact;
}

export function tickVolatility(sector: Sector, phase: MarketPhase): number {
  return (sector.volatility * PHASE_VOLATILITY_MULTIPLIER[phase]) / Math.sqrt(TICKS_PER_MONTH);
}

export function nextTickPrice(input: TickPriceInput, rng: Rng): number {
  const logChange = expectedTickChange(input) + rng.nextNormal() * tickVolatility(input.sector, input.phase);
  return clampPrice(input.company.price * Math.exp(logChange));
}

export type CandleTick = {
  clock: GameClock;
  previousPrice: number;
  price: number;
  wick: number;
};

export function randomWick(rng: Rng): number {
  return Math.abs(rng.nextNormal()) * INTRADAY_WICK_SPREAD;
}

export function appendTickToHistory(history: PriceCandle[], tick: CandleTick): PriceCandle[] {
  const last = history.at(-1);
  if (isFirstTickOfDay(tick.clock) || !last) {
    return trimHistory([...history, openCandle(tick.clock, tick.previousPrice, tick.price, tick.wick)]);
  }
  return [...history.slice(0, -1), extendCandle(last, tick.price, tick.wick)];
}

function openCandle(clock: GameClock, open: number, close: number, wick: number): PriceCandle {
  return {
    month: clock.month,
    day: clock.day,
    open,
    close,
    high: clampPrice(Math.max(open, close) * (1 + wick)),
    low: clampPrice(Math.min(open, close) * (1 - wick)),
  };
}

function extendCandle(candle: PriceCandle, price: number, wick: number): PriceCandle {
  return {
    ...candle,
    close: price,
    high: Math.max(candle.high, clampPrice(price * (1 + wick))),
    low: Math.min(candle.low, clampPrice(price * (1 - wick))),
  };
}

function trimHistory(history: PriceCandle[]): PriceCandle[] {
  return history.length > MAX_HISTORY_CANDLES ? history.slice(-MAX_HISTORY_CANDLES) : history;
}

function clampPrice(price: number): number {
  return Math.max(MIN_PRICE, roundMoney(price));
}
