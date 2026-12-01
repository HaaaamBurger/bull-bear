import {
  SCORE_GOAL_POINTS,
  SCORE_RESILIENCE_POINTS,
  SCORE_SLOWEST_WIN_MONTHS,
  SCORE_SPEED_POINTS,
} from '../config';

export type ScoreInput = {
  goalProgress: number;
  drawdownRatio: number;
  monthsPlayed: number;
  isWon: boolean;
};

const clampRatio = (value: number): number => Math.min(1, Math.max(0, value));

function goalPoints(goalProgress: number): number {
  return SCORE_GOAL_POINTS * clampRatio(goalProgress);
}

function speedPoints(monthsPlayed: number, isWon: boolean): number {
  if (!isWon) return 0;
  return SCORE_SPEED_POINTS * clampRatio(1 - monthsPlayed / SCORE_SLOWEST_WIN_MONTHS);
}

function resiliencePoints(drawdownRatio: number): number {
  return SCORE_RESILIENCE_POINTS * (1 - clampRatio(drawdownRatio));
}

export type ScoreBreakdown = {
  goal: number;
  speed: number;
  resilience: number;
  total: number;
};

export function computeScoreBreakdown({
  goalProgress,
  drawdownRatio,
  monthsPlayed,
  isWon,
}: ScoreInput): ScoreBreakdown {
  const goal = Math.round(goalPoints(goalProgress));
  const speed = Math.round(speedPoints(monthsPlayed, isWon));
  const resilience = Math.round(resiliencePoints(drawdownRatio));
  return { goal, speed, resilience, total: goal + speed + resilience };
}

export function computeScore(input: ScoreInput): number {
  return computeScoreBreakdown(input).total;
}
