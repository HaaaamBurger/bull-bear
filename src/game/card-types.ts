import type { MarketPhase } from './types';

export type ActionCardType = 'ANALYST' | 'INSIDER' | 'HEDGE' | 'LEVERAGE' | 'FORECAST';

export type ActionCard = {
  id: string;
  type: ActionCardType;
};

export type AnalystCall = {
  companyId: string;
  predictedBeat: boolean;
  expiresAtTick: number;
};

export type InsiderTip = {
  companyId: string;
  isPositive: boolean;
  revealTick: number;
};

export type HedgePosition = {
  companyId: string;
  quantity: number;
  strikePrice: number;
};

export type Hedge = {
  id: string;
  positions: HedgePosition[];
  expiresAtTick: number;
};

export type MarginLoan = {
  liabilityId: string;
  dueTick: number;
};

export type MacroForecast = {
  month: number;
  phase: MarketPhase;
};

export type PlayerCards = {
  hand: ActionCard[];
  analystCalls: AnalystCall[];
  insiderTips: InsiderTip[];
  hedges: Hedge[];
  marginLoans: MarginLoan[];
  macroForecast: MacroForecast | null;
};

export type GameNotice =
  | { id: string; kind: 'CARD_DRAWN'; cardType: ActionCardType }
  | { id: string; kind: 'HEDGE_PAYOUT'; amount: number }
  | { id: string; kind: 'MARGIN_REPAID'; amount: number }
  | { id: string; kind: 'BOARD_VOTE'; companyId: string; proposal: BoardProposal; isApproved: boolean };

export type BoardProposal = 'RAISE_DIVIDEND' | 'BUYBACK';

export type BoardDecision = {
  companyId: string;
  month: number;
  proposal: BoardProposal;
  isApproved: boolean;
};

export type CardOutcome =
  | { type: 'ANALYST'; companyId: string; predictedBeat: boolean }
  | { type: 'INSIDER'; companyId: string; isPositive: boolean; delayDays: number; fine: number }
  | { type: 'HEDGE'; protectedValue: number; days: number }
  | { type: 'LEVERAGE'; amount: number; repayAmount: number; days: number }
  | { type: 'FORECAST'; phase: MarketPhase };
