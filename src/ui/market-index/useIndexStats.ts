import { useMemo } from 'react';
import { changeOverDays, DAYS_PER_MONTH, FIRST_GAME_MONTH, MONTHS_PER_YEAR, type PriceCandle } from '@/game';
import { useActiveGame } from '@/store/hooks';

const DAYS_PER_YEAR = DAYS_PER_MONTH * MONTHS_PER_YEAR;

export type IndexStats = {
  value: number;
  history: PriceCandle[];
  dayChange: number;
  sinceStartChange: number | null;
  yearChange: number | null;
};

const LAST_PRE_GAME_MONTH = FIRST_GAME_MONTH - 1;
const LAST_DAY_OF_MONTH = DAYS_PER_MONTH - 1;

function changeSinceGameStart(history: PriceCandle[], value: number): number | null {
  const startCandle = history.find(
    (candle) => candle.month === LAST_PRE_GAME_MONTH && candle.day === LAST_DAY_OF_MONTH,
  );
  return startCandle ? value / startCandle.close - 1 : null;
}

function changeOverYear(history: PriceCandle[], value: number): number | null {
  return history.length >= DAYS_PER_YEAR ? changeOverDays(history, value, DAYS_PER_YEAR) : null;
}

export function useIndexStats(): IndexStats {
  const { index } = useActiveGame().market;
  return useMemo(
    () => ({
      value: index.value,
      history: index.history,
      dayChange: changeOverDays(index.history, index.value, 1),
      sinceStartChange: changeSinceGameStart(index.history, index.value),
      yearChange: changeOverYear(index.history, index.value),
    }),
    [index],
  );
}
