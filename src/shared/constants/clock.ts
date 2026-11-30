import { TICKS_PER_DAY } from '@/game';

export const DAY_DURATION_MS = 15_000;
export const BASE_TICK_INTERVAL_MS = DAY_DURATION_MS / TICKS_PER_DAY;
export const GAME_SPEEDS = [1, 4, 16] as const;
export type GameSpeed = (typeof GAME_SPEEDS)[number];
export const DEFAULT_GAME_SPEED: GameSpeed = 1;
export const HOTKEYS = {
  pause: ' ',
  buy: 'b',
  sell: 's',
  previous: 'ArrowUp',
  next: 'ArrowDown',
} as const;
