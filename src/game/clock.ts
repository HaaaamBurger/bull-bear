import { DAYS_PER_MONTH, TICKS_PER_DAY, TICKS_PER_MONTH } from './config';
import type { GameClock } from './types';

export function absoluteTick({ month, day, tickInDay }: GameClock): number {
  return month * TICKS_PER_MONTH + day * TICKS_PER_DAY + tickInDay;
}

export function isFirstTickOfDay(clock: GameClock): boolean {
  return clock.tickInDay === 0;
}

export function isLastTickOfDay(clock: GameClock): boolean {
  return clock.tickInDay === TICKS_PER_DAY - 1;
}

export function isLastTickOfMonth(clock: GameClock): boolean {
  return isLastTickOfDay(clock) && clock.day === DAYS_PER_MONTH - 1;
}

export function nextClock(clock: GameClock): GameClock {
  const { month, day, tickInDay } = clock;
  if (!isLastTickOfDay(clock)) return { month, day, tickInDay: tickInDay + 1 };
  if (!isLastTickOfMonth(clock)) return { month, day: day + 1, tickInDay: 0 };
  return { month: month + 1, day: 0, tickInDay: 0 };
}

export function pickClock({ month, day, tickInDay }: GameClock): GameClock {
  return { month, day, tickInDay };
}

export function monthProgress(clock: GameClock): number {
  return (clock.day * TICKS_PER_DAY + clock.tickInDay) / TICKS_PER_MONTH;
}

export function clockFromAbsoluteTick(tick: number): GameClock {
  const month = Math.floor(tick / TICKS_PER_MONTH);
  const withinMonth = tick - month * TICKS_PER_MONTH;
  return { month, day: Math.floor(withinMonth / TICKS_PER_DAY), tickInDay: withinMonth % TICKS_PER_DAY };
}
