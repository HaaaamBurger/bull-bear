import type { Rng } from '../random/rng';
import type { GameState } from '../types';
import { isRateDecisionMonth, nextInterestRate } from './central-bank';
import { inflationNews, publishEconomyNews, rateChangeNews } from './economy-news';
import { applyMonthlyInflation } from './inflation';

export function applyMonthlyEconomy(state: GameState, closedMonth: number, rng: Rng): GameState {
  const inflated = applyMonthlyInflation(state, rng);
  const withInflationNews = publishEconomyNews(
    inflated,
    inflationNews(state.economy.inflationRate, inflated.economy.inflationRate),
  );
  return isRateDecisionMonth(closedMonth) ? applyRateDecision(withInflationNews) : withInflationNews;
}

function applyRateDecision(state: GameState): GameState {
  const previousRate = state.market.interestRate;
  const interestRate = nextInterestRate(previousRate, state.economy.inflationRate);
  const decided = { ...state, market: { ...state.market, interestRate } };
  return publishEconomyNews(decided, rateChangeNews(previousRate, interestRate));
}
