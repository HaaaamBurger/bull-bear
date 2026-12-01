import { CONCENTRATED_HOLDINGS, DEEP_DRAWDOWN_RATIO, INSIGHT_LIMIT, MAIN_SOURCE_SHARE } from '../config';
import { assetIncome, passiveIncome } from '../player/finance';
import type { GameState } from '../types';
import { hasMarginLoan } from '../victory/status';
import type { RunStats } from './run-stats';

export type RunInsightId =
  | 'CASH_RAN_OUT'
  | 'MARGIN_DEBT_LEFT'
  | 'DEEP_DRAWDOWN'
  | 'NO_DEALS'
  | 'CONCENTRATED'
  | 'LAVISH_LIFE'
  | 'DEALS_PAID_OFF'
  | 'DIVIDENDS_PAID_OFF';

type InsightCheck = (state: GameState, stats: RunStats) => boolean;

const hasPassiveIncome = (state: GameState): boolean =>
  passiveIncome(state.player, state.market.companies) > 0;

function dealsShare(state: GameState): number {
  const passive = passiveIncome(state.player, state.market.companies);
  return passive > 0 ? assetIncome(state.player) / passive : 0;
}

// Ordered by priority: what ended or hurt the run first, then what worked.
const INSIGHT_CHECKS: [RunInsightId, InsightCheck][] = [
  ['CASH_RAN_OUT', (state) => state.status === 'LOST'],
  ['MARGIN_DEBT_LEFT', (state) => hasMarginLoan(state.player)],
  ['DEEP_DRAWDOWN', (_state, stats) => stats.drawdownRatio >= DEEP_DRAWDOWN_RATIO],
  ['NO_DEALS', (state) => state.player.otherAssets.length === 0],
  [
    'CONCENTRATED',
    (state) => state.player.holdings.length > 0 && state.player.holdings.length <= CONCENTRATED_HOLDINGS,
  ],
  ['LAVISH_LIFE', (state) => state.player.lifestyle === 'LAVISH'],
  ['DEALS_PAID_OFF', (state) => hasPassiveIncome(state) && dealsShare(state) >= MAIN_SOURCE_SHARE],
  ['DIVIDENDS_PAID_OFF', (state) => hasPassiveIncome(state) && dealsShare(state) < MAIN_SOURCE_SHARE],
];

export function runInsights(state: GameState, stats: RunStats): RunInsightId[] {
  return INSIGHT_CHECKS.filter(([, check]) => check(state, stats))
    .map(([id]) => id)
    .slice(0, INSIGHT_LIMIT);
}
