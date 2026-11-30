import {
  SCORE_GOAL_POINTS,
  SCORE_RESILIENCE_POINTS,
  SCORE_SLOWEST_WIN_MONTHS,
  SCORE_SPEED_POINTS,
  TARGET_NET_WORTH,
} from '../config';

export type ScoreInput = {
  netWorth: number;
  maxDrawdown: number;
  monthsPlayed: number;
  isWon: boolean;
};

const clampRatio = (value: number): number => Math.min(1, Math.max(0, value));

function goalPoints(netWorth: number): number {
  return SCORE_GOAL_POINTS * clampRatio(netWorth / TARGET_NET_WORTH);
}

function speedPoints(monthsPlayed: number, isWon: boolean): number {
  if (!isWon) return 0;
  return SCORE_SPEED_POINTS * clampRatio(1 - monthsPlayed / SCORE_SLOWEST_WIN_MONTHS);
}

function resiliencePoints(maxDrawdown: number): number {
  return SCORE_RESILIENCE_POINTS * (1 - clampRatio(maxDrawdown / TARGET_NET_WORTH));
}

export function computeScore({ netWorth, maxDrawdown, monthsPlayed, isWon }: ScoreInput): number {
  return Math.round(goalPoints(netWorth) + speedPoints(monthsPlayed, isWon) + resiliencePoints(maxDrawdown));
}
