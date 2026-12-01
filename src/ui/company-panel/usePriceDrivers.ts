import { useMemo } from 'react';
import { absoluteTick, explainPriceMove, findSector, type Company, type PriceMoveExplanation } from '@/game';
import { useActiveGame, useCatalog } from '@/store/hooks';

export function usePriceDrivers(company: Company): PriceMoveExplanation {
  const game = useActiveGame();
  const { sectors } = useCatalog();
  const nowTick = absoluteTick(game);
  const { phase, interestRate } = game.market;
  const newsHistory = game.news.history;
  return useMemo(
    () =>
      explainPriceMove({
        company,
        sector: findSector(sectors, company.sectorId),
        phase,
        interestRate,
        newsHistory,
        nowTick,
      }),
    [company, sectors, phase, interestRate, newsHistory, nowTick],
  );
}
