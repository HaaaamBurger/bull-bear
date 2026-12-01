import { clearMonthlyForecast, settleCardEffects } from '../cards/card-effects';
import { drawPaydayCard } from '../cards/hand';
import { absoluteTick, isLastTickOfDay, isLastTickOfMonth } from '../clock';
import { applyMonthlyEconomy } from '../economy/monthly-economy';
import { rollDeal, rollLifeEvent } from '../life-events/roll';
import { settleMonth } from '../player/monthly-cash';
import { createRng, type Rng } from '../random/rng';
import { recordMonthlyNetWorth } from '../records/run-stats';
import type { GameCatalog, GameState } from '../types';
import { evaluateStatus, isGoalReached, trackNegativeCash } from '../victory/status';
import { runMarketTick } from './market-tick';

export function canAdvanceTime(state: GameState): boolean {
  return state.status === 'PLAYING' && state.pendingLifeEvent === null;
}

export function advanceTick(state: GameState, catalog: GameCatalog): GameState {
  if (!canAdvanceTime(state)) return state;
  const rng = createRng(state.rngState);
  const ticked = settleCardEffects({ ...state, ...runMarketTick(state, catalog, rng) }, absoluteTick(state));
  const next = isLastTickOfMonth(state)
    ? closeMonth(ticked, state.month, catalog, rng)
    : closeDayIfEnded(ticked, state);
  return { ...next, rngState: rng.getState() };
}

export function advanceTicks(state: GameState, catalog: GameCatalog, count: number): GameState {
  let current = state;
  for (let step = 0; step < count && canAdvanceTime(current); step += 1) {
    current = advanceTick(current, catalog);
  }
  return current;
}

function closeDayIfEnded(ticked: GameState, previous: GameState): GameState {
  if (!isLastTickOfDay(previous) || !isGoalReached(ticked.player, ticked.market.companies)) return ticked;
  return { ...ticked, status: 'WON' };
}

function closeMonth(state: GameState, closedMonth: number, catalog: GameCatalog, rng: Rng): GameState {
  const { player, settlement } = settleMonth(state.player, state.market, closedMonth);
  const trackedPlayer = trackNegativeCash(player);
  const settled = applyMonthlyEconomy(
    recordMonthlyNetWorth({
      ...state,
      player: trackedPlayer,
      lastSettlement: settlement,
      status: evaluateStatus(trackedPlayer, state.market.companies),
    }),
    closedMonth,
    rng,
  );
  const pendingLifeEvent = rollLifeEvent(settled, catalog.lifeEvents, rng) ?? rollDeal(catalog.deals, rng);
  const withEvent = { ...settled, pendingLifeEvent };
  return clearMonthlyForecast(drawPaydayCard(withEvent, closedMonth, rng));
}
