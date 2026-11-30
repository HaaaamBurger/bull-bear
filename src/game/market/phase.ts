import { PHASE_TRANSITIONS } from '../config';
import type { Rng } from '../random/rng';
import type { MarketPhase } from '../types';

export function nextPhase(current: MarketPhase, rng: Rng): MarketPhase {
  const transitions = Object.entries(PHASE_TRANSITIONS[current]) as [MarketPhase, number][];
  const [phase] = rng.pickWeighted(transitions, ([, probability]) => probability);
  return phase;
}
