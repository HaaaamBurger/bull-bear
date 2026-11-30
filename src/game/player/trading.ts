import { MIN_TRADE_COMMISSION, TRADE_COMMISSION_RATE } from '../config';
import { capitalGainsTax } from '../economy/taxes';
import { findInstrument, isIndexFund, type Instrument } from '../market/instruments';
import {
  applyPriceImpact,
  averageFillPrice,
  priceAfterTrade,
  priceImpact,
  type TradeSide,
} from '../market/liquidity';
import { roundMoney } from '../math';
import { failure, success, type GameResult } from '../result';
import type { ClosedTrade, GameState, Holding, MarketState, PlayerState } from '../types';

export type TradeQuote = {
  pricePerShare: number;
  grossAmount: number;
  commission: number;
  priceImpact: number;
  priceAfter: number;
};

type QuotableInstrument = Pick<Instrument, 'price' | 'dailyVolume'>;

export function tradeCommission(grossAmount: number): number {
  return roundMoney(Math.max(MIN_TRADE_COMMISSION, grossAmount * TRADE_COMMISSION_RATE));
}

export function quoteTrade(
  instrument: QuotableInstrument,
  quantity: number,
  side: TradeSide = 'BUY',
): TradeQuote {
  const impact = priceImpact(quantity, instrument.dailyVolume);
  const pricePerShare = averageFillPrice(instrument.price, impact, side);
  const grossAmount = roundMoney(pricePerShare * quantity);
  return {
    pricePerShare,
    grossAmount,
    commission: tradeCommission(grossAmount),
    priceImpact: impact,
    priceAfter: priceAfterTrade(instrument.price, impact, side),
  };
}

export function maxAffordableShares(instrument: QuotableInstrument, cash: number): number {
  let low = 0;
  let high = Math.max(0, Math.floor(cash / instrument.price));
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (buyCost(instrument, middle) <= cash) low = middle;
    else high = middle - 1;
  }
  return low;
}

export function findHolding(player: PlayerState, companyId: string): Holding | undefined {
  return player.holdings.find((holding) => holding.companyId === companyId);
}

export function buyShares(state: GameState, companyId: string, quantity: number): GameResult<GameState> {
  if (!isValidQuantity(quantity)) return failure('INVALID_QUANTITY');
  const company = findInstrument(state.market.companies, companyId);
  if (!company) return failure('UNKNOWN_COMPANY');
  const quote = quoteTrade(company, quantity, 'BUY');
  const cost = roundMoney(quote.grossAmount + quote.commission);
  if (cost > state.player.cash) return failure('INSUFFICIENT_FUNDS');
  const player = addShares(state.player, { companyId, quantity, price: quote.pricePerShare, cost });
  return success({ ...state, player, market: movePrice(state.market, companyId, quote.priceAfter) });
}

export function sellShares(state: GameState, companyId: string, quantity: number): GameResult<GameState> {
  if (!isValidQuantity(quantity)) return failure('INVALID_QUANTITY');
  const company = findInstrument(state.market.companies, companyId);
  if (!company) return failure('UNKNOWN_COMPANY');
  const holding = findHolding(state.player, companyId);
  if (!holding || holding.quantity < quantity) return failure('INSUFFICIENT_SHARES');
  const quote = quoteTrade(company, quantity, 'SELL');
  const player = removeShares(state.player, { quote, holding, quantity, month: state.month });
  return success({ ...state, player, market: movePrice(state.market, companyId, quote.priceAfter) });
}

function isValidQuantity(quantity: number): boolean {
  return Number.isInteger(quantity) && quantity > 0;
}

function buyCost(instrument: QuotableInstrument, quantity: number): number {
  const quote = quoteTrade(instrument, quantity, 'BUY');
  return roundMoney(quote.grossAmount + quote.commission);
}

function movePrice(market: MarketState, companyId: string, price: number): MarketState {
  if (isIndexFund(companyId)) return market;
  const companies = market.companies.map((company) =>
    company.id === companyId ? applyPriceImpact(company, price) : company,
  );
  return { ...market, companies };
}

type Purchase = { companyId: string; quantity: number; price: number; cost: number };

function addShares(player: PlayerState, purchase: Purchase): PlayerState {
  const existing = findHolding(player, purchase.companyId);
  const updated = mergeIntoHolding(existing, purchase);
  const others = player.holdings.filter((holding) => holding.companyId !== purchase.companyId);
  return { ...player, cash: roundMoney(player.cash - purchase.cost), holdings: [...others, updated] };
}

function mergeIntoHolding(existing: Holding | undefined, { companyId, quantity, price }: Purchase): Holding {
  if (!existing) return { companyId, quantity, averagePrice: roundMoney(price) };
  const totalQuantity = existing.quantity + quantity;
  const averagePrice = (existing.averagePrice * existing.quantity + price * quantity) / totalQuantity;
  return { companyId, quantity: totalQuantity, averagePrice: roundMoney(averagePrice) };
}

type SaleInput = { quote: TradeQuote; holding: Holding; quantity: number; month: number };

function removeShares(player: PlayerState, sale: SaleInput): PlayerState {
  const proceeds = roundMoney(sale.quote.grossAmount - sale.quote.commission);
  const closedTrade = buildClosedTrade(sale, proceeds);
  return {
    ...player,
    cash: roundMoney(player.cash + proceeds - closedTrade.tax),
    holdings: reduceHolding(player.holdings, sale.holding, sale.quantity),
    closedTrades: [...player.closedTrades, closedTrade],
  };
}

function reduceHolding(holdings: Holding[], holding: Holding, quantity: number): Holding[] {
  const remaining = holding.quantity - quantity;
  const others = holdings.filter((candidate) => candidate.companyId !== holding.companyId);
  return remaining > 0 ? [...others, { ...holding, quantity: remaining }] : others;
}

function buildClosedTrade(sale: SaleInput, proceeds: number): ClosedTrade {
  const costBasis = sale.holding.averagePrice * sale.quantity;
  const tax = capitalGainsTax(proceeds, costBasis);
  return {
    companyId: sale.holding.companyId,
    month: sale.month,
    quantity: sale.quantity,
    profit: roundMoney(proceeds - costBasis - tax),
    tax,
  };
}
