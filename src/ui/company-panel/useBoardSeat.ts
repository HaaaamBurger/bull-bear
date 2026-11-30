import { useMemo } from 'react';
import {
  approvalChance,
  BOARD_SEAT_STAKE,
  hasBoardSeat,
  monthsUntilNextVote,
  ownershipStake,
  type Company,
} from '@/game';
import { useActiveGame } from '@/store/hooks';

export type BoardSeat = {
  stake: number;
  hasSeat: boolean;
  seatProgress: number;
  approvalChance: number;
  monthsUntilVote: number;
};

export function useBoardSeat(company: Company): BoardSeat {
  const { player, month } = useActiveGame();
  return useMemo(() => {
    const stake = ownershipStake(player, company);
    return {
      stake,
      hasSeat: hasBoardSeat(player, company),
      seatProgress: stake / BOARD_SEAT_STAKE,
      approvalChance: approvalChance(stake),
      monthsUntilVote: monthsUntilNextVote(player, company.id, month),
    };
  }, [player, company, month]);
}
