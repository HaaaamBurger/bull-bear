import { DEFAULT_CATALOG } from '@/data';
import { createEmptyCards } from '../player/create-player';
import { createNewGame } from '../turn/new-game';
import type { Company, GameState, PlayerState, Sector } from '../types';

export const TEST_SEED = 42;
export const TEST_PROFESSION_ID = 'programmer';

export function buildGame(overrides: Partial<GameState> = {}): GameState {
  return { ...createNewGame(DEFAULT_CATALOG, TEST_PROFESSION_ID, TEST_SEED), ...overrides };
}

export function buildPlayer(overrides: Partial<PlayerState> = {}): PlayerState {
  return {
    professionId: TEST_PROFESSION_ID,
    salary: 3000,
    cash: 1000,
    expenses: [{ id: 'rent', nameKey: 'rent', amount: 1000 }],
    liabilities: [{ id: 'loan', nameKey: 'loan', balance: 500, monthlyPayment: 200 }],
    holdings: [],
    otherAssets: [],
    closedTrades: [],
    monthsWithNegativeCash: 0,
    lifestyle: 'BALANCED',
    cards: createEmptyCards(),
    boardDecisions: [],
    ...overrides,
  };
}

export function buildCompany(overrides: Partial<Company> = {}): Company {
  return {
    id: 'acme',
    ticker: 'ACME',
    name: 'Acme',
    sectorId: 'tech',
    price: 100,
    history: [],
    eps: 10,
    epsGrowth: 0,
    payoutRatio: 0.6,
    sharesOutstanding: 1_000_000,
    debtLevel: 'MEDIUM',
    earningsMonthOffset: 0,
    lastEarnings: null,
    presetEarningsNoise: null,
    ...overrides,
  };
}

export function buildSector(overrides: Partial<Sector> = {}): Sector {
  return { id: 'tech', fairPE: 10, volatility: 0.05, phaseSensitivity: 1, ...overrides };
}

export function withPlayer(state: GameState, overrides: Partial<PlayerState>): GameState {
  return { ...state, player: { ...state.player, ...overrides } };
}
