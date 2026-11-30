import { HEDGE_DURATION_DAYS, TICKS_PER_DAY } from '../../config';
import { findInstrument } from '../../market/instruments';
import { roundMoney, sumBy } from '../../math';
import { failure, success } from '../../result';
import type { Company, Holding, HedgePosition } from '../../types';
import type { CardStrategy } from '../card.types';
import { updateCards } from '../card-state';

const HEDGE_ID_PREFIX = 'hedge-';

function toPosition(holding: Holding, companies: Company[]): HedgePosition[] {
  const instrument = findInstrument(companies, holding.companyId);
  return instrument
    ? [{ companyId: instrument.id, quantity: holding.quantity, strikePrice: instrument.price }]
    : [];
}

export const hedgeStrategy: CardStrategy = {
  type: 'HEDGE',
  requiresCompany: false,
  play: ({ state, nowTick }) => {
    const positions = state.player.holdings.flatMap((holding) => toPosition(holding, state.market.companies));
    if (positions.length === 0) return failure('NOTHING_TO_HEDGE');
    const hedge = {
      id: `${HEDGE_ID_PREFIX}${nowTick}`,
      positions,
      expiresAtTick: nowTick + HEDGE_DURATION_DAYS * TICKS_PER_DAY,
    };
    const protectedValue = roundMoney(
      sumBy(positions, (position) => position.quantity * position.strikePrice),
    );
    return success({
      state: updateCards(state, (cards) => ({ ...cards, hedges: [...cards.hedges, hedge] })),
      outcome: { type: 'HEDGE', protectedValue, days: HEDGE_DURATION_DAYS },
    });
  },
};
