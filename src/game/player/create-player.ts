import { DEFAULT_LIFESTYLE } from '../config';
import type { PlayerCards, PlayerState, Profession } from '../types';

export function createPlayer(profession: Profession): PlayerState {
  return {
    professionId: profession.id,
    salary: profession.salary,
    cash: profession.startingCash,
    expenses: profession.expenses.map((expense) => ({ ...expense })),
    liabilities: profession.liabilities.map((liability) => ({ ...liability })),
    holdings: [],
    otherAssets: [],
    closedTrades: [],
    monthsWithNegativeCash: 0,
    lifestyle: DEFAULT_LIFESTYLE,
    cards: createEmptyCards(),
    boardDecisions: [],
  };
}

export function createEmptyCards(): PlayerCards {
  return { hand: [], analystCalls: [], insiderTips: [], hedges: [], marginLoans: [], macroForecast: null };
}
