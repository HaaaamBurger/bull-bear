import { drawCards } from '../cards/hand';
import { FIRST_GAME_MONTH, HISTORY_MONTHS, STARTING_HAND_SIZE, TICKS_PER_MONTH } from '../config';
import { createEconomy } from '../economy/inflation';
import { createMarket } from '../market/market';
import { createPlayer } from '../player/create-player';
import { createRng, type Rng } from '../random/rng';
import { createRunRecord } from '../records/run-stats';
import type { DailyChallenge, GameCatalog, GameState, Profession } from '../types';
import { runMarketTick, type MarketTickState } from './market-tick';

export function findProfession(catalog: GameCatalog, professionId: string): Profession {
  const profession = catalog.professions.find((candidate) => candidate.id === professionId);
  if (!profession) throw new Error(`Unknown profession: ${professionId}`);
  return profession;
}

export function createNewGame(
  catalog: GameCatalog,
  professionId: string,
  seed: number,
  challenge: DailyChallenge | null = null,
): GameState {
  const rng = createRng(seed);
  const prehistory = simulateHistory(catalog, rng);
  const player = createPlayer(findProfession(catalog, professionId));
  const base: GameState = {
    ...prehistory,
    news: { active: prehistory.news.active, history: prehistory.news.active, scheduled: [] },
    seed,
    challenge,
    run: createRunRecord({ player, market: prehistory.market }),
    rngState: 0,
    player,
    economy: createEconomy(),
    pendingLifeEvent: null,
    status: 'PLAYING',
    lastSettlement: null,
    notices: [],
    nextCardSequence: 0,
  };
  const withHand = drawCards(base, STARTING_HAND_SIZE, rng);
  return { ...withHand, rngState: rng.getState() };
}

function simulateHistory(catalog: GameCatalog, rng: Rng): MarketTickState {
  let state: MarketTickState = {
    month: FIRST_GAME_MONTH - HISTORY_MONTHS,
    day: 0,
    tickInDay: 0,
    market: createMarket(catalog.companies, catalog.sectors, rng),
    news: { active: [], history: [], scheduled: [] },
    nextNewsSequence: 0,
  };
  for (let step = 0; step < HISTORY_MONTHS * TICKS_PER_MONTH; step += 1) {
    state = runMarketTick(state, catalog, rng);
  }
  return state;
}
