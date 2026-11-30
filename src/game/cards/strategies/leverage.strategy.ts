import {
  LEVERAGE_AMOUNT,
  LEVERAGE_DURATION_DAYS,
  LEVERAGE_INTEREST,
  MARGIN_LOAN_ID_PREFIX,
  MARGIN_LOAN_NAME_KEY,
  TICKS_PER_DAY,
} from '../../config';
import { roundMoney } from '../../math';
import { netWorth } from '../../player/finance';
import { success } from '../../result';
import type { GameState } from '../../types';
import type { CardStrategy } from '../card.types';
import { updateCards } from '../card-state';

function loanAmount(state: GameState): number {
  const worth = netWorth(state.player, state.market.companies);
  return Math.round(Math.min(LEVERAGE_AMOUNT.max, Math.max(LEVERAGE_AMOUNT.min, worth)));
}

export const leverageStrategy: CardStrategy = {
  type: 'LEVERAGE',
  requiresCompany: false,
  play: ({ state, nowTick }) => {
    const amount = loanAmount(state);
    const repayAmount = roundMoney(amount * (1 + LEVERAGE_INTEREST));
    const liability = {
      id: `${MARGIN_LOAN_ID_PREFIX}${nowTick}`,
      nameKey: MARGIN_LOAN_NAME_KEY,
      balance: repayAmount,
      monthlyPayment: 0,
    };
    const player = {
      ...state.player,
      cash: roundMoney(state.player.cash + amount),
      liabilities: [...state.player.liabilities, liability],
    };
    const loan = { liabilityId: liability.id, dueTick: nowTick + LEVERAGE_DURATION_DAYS * TICKS_PER_DAY };
    return success({
      state: updateCards({ ...state, player }, (cards) => ({
        ...cards,
        marginLoans: [...cards.marginLoans, loan],
      })),
      outcome: { type: 'LEVERAGE', amount, repayAmount, days: LEVERAGE_DURATION_DAYS },
    });
  },
};
