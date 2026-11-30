import { findInstrument } from '../market/instruments';
import { roundMoney, sumBy } from '../math';
import type { Company, GameState, Hedge, HedgePosition, PlayerCards, PlayerState } from '../types';
import { updateCards } from './card-state';
import { addNotice } from './hand';

const HEDGE_NOTICE_PREFIX = 'notice-hedge-';
const MARGIN_NOTICE_PREFIX = 'notice-margin-';

function positionPayout(position: HedgePosition, player: PlayerState, companies: Company[]): number {
  const instrument = findInstrument(companies, position.companyId);
  const held = player.holdings.find((holding) => holding.companyId === position.companyId)?.quantity ?? 0;
  if (!instrument) return 0;
  return Math.min(held, position.quantity) * Math.max(0, position.strikePrice - instrument.price);
}

export function hedgePayout(hedge: Hedge, player: PlayerState, companies: Company[]): number {
  return roundMoney(sumBy(hedge.positions, (position) => positionPayout(position, player, companies)));
}

function settleHedges(state: GameState, nowTick: number): GameState {
  const expired = state.player.cards.hedges.filter((hedge) => hedge.expiresAtTick <= nowTick);
  return expired.reduce((current, hedge) => {
    const payout = hedgePayout(hedge, current.player, current.market.companies);
    const withCash = {
      ...current,
      player: { ...current.player, cash: roundMoney(current.player.cash + payout) },
    };
    const withoutHedge = updateCards(withCash, (cards) => ({
      ...cards,
      hedges: cards.hedges.filter((candidate) => candidate.id !== hedge.id),
    }));
    return addNotice(withoutHedge, {
      id: `${HEDGE_NOTICE_PREFIX}${hedge.id}`,
      kind: 'HEDGE_PAYOUT',
      amount: payout,
    });
  }, state);
}

function settleMarginLoans(state: GameState, nowTick: number): GameState {
  const due = state.player.cards.marginLoans.filter((loan) => loan.dueTick <= nowTick);
  return due.reduce((current, loan) => {
    const liability = current.player.liabilities.find((candidate) => candidate.id === loan.liabilityId);
    const withoutLoan = updateCards(current, (cards) => ({
      ...cards,
      marginLoans: cards.marginLoans.filter((candidate) => candidate.liabilityId !== loan.liabilityId),
    }));
    if (!liability) return withoutLoan;
    const player = {
      ...withoutLoan.player,
      cash: roundMoney(withoutLoan.player.cash - liability.balance),
      liabilities: withoutLoan.player.liabilities.filter((candidate) => candidate.id !== liability.id),
    };
    const notice = {
      id: `${MARGIN_NOTICE_PREFIX}${liability.id}`,
      kind: 'MARGIN_REPAID' as const,
      amount: liability.balance,
    };
    return addNotice({ ...withoutLoan, player }, notice);
  }, state);
}

function dropStaleIntel(cards: PlayerCards, nowTick: number): PlayerCards {
  return {
    ...cards,
    analystCalls: cards.analystCalls.filter((call) => call.expiresAtTick > nowTick),
    insiderTips: cards.insiderTips.filter((tip) => tip.revealTick > nowTick),
  };
}

export function settleCardEffects(state: GameState, nowTick: number): GameState {
  const settled = settleMarginLoans(settleHedges(state, nowTick), nowTick);
  return updateCards(settled, (cards) => dropStaleIntel(cards, nowTick));
}

export function clearMonthlyForecast(state: GameState): GameState {
  return updateCards(state, (cards) => ({ ...cards, macroForecast: null }));
}
