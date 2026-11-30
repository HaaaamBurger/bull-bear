import { useMemo } from 'react';
import { absoluteTick, TICKS_PER_DAY } from '@/game';
import { t } from '@/shared/i18n';
import { formatMoney } from '@/shared/format';
import { useActiveGame } from '@/store/hooks';

export type ActiveEffect = { id: string; text: string };

const daysLeft = (untilTick: number, nowTick: number): number =>
  Math.max(0, Math.ceil((untilTick - nowTick) / TICKS_PER_DAY));

export function useActiveEffects(): ActiveEffect[] {
  const game = useActiveGame();
  const { cards, liabilities } = game.player;
  const nowTick = absoluteTick(game);
  const today = nowTick - (nowTick % TICKS_PER_DAY);

  return useMemo(() => {
    const hedges = cards.hedges.map((hedge) => {
      const value = hedge.positions.reduce(
        (sum, position) => sum + position.quantity * position.strikePrice,
        0,
      );
      return {
        id: hedge.id,
        text: t().CARD_TEXTS.hedgeActive(formatMoney(value), daysLeft(hedge.expiresAtTick, today)),
      };
    });
    const loans = cards.marginLoans.flatMap((loan) => {
      const liability = liabilities.find((candidate) => candidate.id === loan.liabilityId);
      if (!liability) return [];
      return [
        {
          id: loan.liabilityId,
          text: t().CARD_TEXTS.loanActive(formatMoney(liability.balance), daysLeft(loan.dueTick, today)),
        },
      ];
    });
    return [...hedges, ...loans];
  }, [cards.hedges, cards.marginLoans, liabilities, today]);
}
