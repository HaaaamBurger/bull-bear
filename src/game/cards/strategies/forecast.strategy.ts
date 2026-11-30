import { nextPhase } from '../../market/phase';
import { success } from '../../result';
import type { CardStrategy } from '../card.types';
import { updateCards } from '../card-state';

export const forecastStrategy: CardStrategy = {
  type: 'FORECAST',
  requiresCompany: false,
  play: ({ state, rng }) => {
    const phase = state.market.presetNextPhase ?? nextPhase(state.market.phase, rng);
    const withPreset = { ...state, market: { ...state.market, presetNextPhase: phase } };
    return success({
      state: updateCards(withPreset, (cards) => ({ ...cards, macroForecast: { month: state.month, phase } })),
      outcome: { type: 'FORECAST', phase },
    });
  },
};
