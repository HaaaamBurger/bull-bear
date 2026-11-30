import { useMemo, useState } from 'react';
import { afterDividendTax, capitalGainsTax, findHolding, maxAffordableShares, quoteTrade } from '@/game';
import { useActiveGame } from '@/store/hooks';
import type { TradeMode } from '@/store/game.store';
import type { TradableInstrument } from '../shared/instruments';

const DEFAULT_QUANTITY = 1;

export type TradeImpact = {
  passiveIncomeChange: number;
  realizedProfit: number | null;
  ownershipAfter: number | null;
};

export type TradeForm = {
  quantity: number;
  maxQuantity: number;
  grossAmount: number;
  commission: number;
  tax: number;
  total: number;
  cashAfter: number;
  averagePrice: number;
  priceImpact: number;
  priceAfter: number;
  isValid: boolean;
  impact: TradeImpact;
  setQuantity: (quantity: number) => void;
  setFraction: (fraction: number) => void;
};

function maxQuantityFor(
  mode: TradeMode,
  instrument: TradableInstrument,
  cash: number,
  ownedQuantity: number,
): number {
  return mode === 'BUY' ? maxAffordableShares(instrument, cash) : ownedQuantity;
}

type ImpactInput = { mode: TradeMode; instrument: TradableInstrument; quantity: number; netAmount: number };

function useOwnershipAfter({ mode, instrument, quantity }: ImpactInput): number | null {
  const { player, market } = useActiveGame();
  const company = market.companies.find((candidate) => candidate.id === instrument.id);
  if (!company) return null;
  const owned = findHolding(player, instrument.id)?.quantity ?? 0;
  const direction = mode === 'BUY' ? 1 : -1;
  return Math.max(0, owned + direction * quantity) / company.sharesOutstanding;
}

function useTradeImpact(input: ImpactInput): TradeImpact {
  const { mode, instrument, quantity, netAmount } = input;
  const { player } = useActiveGame();
  const direction = mode === 'BUY' ? 1 : -1;
  const passiveIncomeChange = direction * afterDividendTax(instrument.monthlyDividendPerShare * quantity);
  const averagePrice = findHolding(player, instrument.id)?.averagePrice ?? instrument.price;
  return {
    passiveIncomeChange,
    realizedProfit: mode === 'SELL' ? netAmount - averagePrice * quantity : null,
    ownershipAfter: useOwnershipAfter(input),
  };
}

export function useTradeForm(mode: TradeMode, instrument: TradableInstrument): TradeForm {
  const { player } = useActiveGame();
  const [quantity, setQuantity] = useState(DEFAULT_QUANTITY);
  const ownedQuantity = findHolding(player, instrument.id)?.quantity ?? 0;
  const maxQuantity = maxQuantityFor(mode, instrument, player.cash, ownedQuantity);

  const quote = useMemo(() => quoteTrade(instrument, quantity, mode), [instrument, quantity, mode]);
  const direction = mode === 'BUY' ? 1 : -1;
  const averageCost = findHolding(player, instrument.id)?.averagePrice ?? instrument.price;
  const proceeds = quote.grossAmount - quote.commission;
  const tax = mode === 'SELL' ? capitalGainsTax(proceeds, averageCost * quantity) : 0;
  const total = mode === 'BUY' ? quote.grossAmount + quote.commission : proceeds - tax;
  const impact = useTradeImpact({ mode, instrument, quantity, netAmount: total });

  return {
    quantity,
    maxQuantity,
    grossAmount: quote.grossAmount,
    commission: quote.commission,
    tax,
    total,
    cashAfter: player.cash - direction * total,
    averagePrice: quote.pricePerShare,
    priceImpact: quote.priceImpact,
    priceAfter: quote.priceAfter,
    isValid: Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity,
    impact,
    setQuantity,
    setFraction: (fraction) => setQuantity(Math.max(DEFAULT_QUANTITY, Math.floor(maxQuantity * fraction))),
  };
}
