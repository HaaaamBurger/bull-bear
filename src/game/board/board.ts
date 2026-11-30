import {
  BOARD_BASE_SUPPORT,
  BOARD_COOLDOWN_MONTHS,
  BOARD_NEWS_HALF_LIFE_DAYS,
  BOARD_NOTICE_PREFIX,
  BOARD_SEAT_STAKE,
  BUYBACK_NEWS_IMPACT,
  BUYBACK_SHARE,
  BUYBACK_TEMPLATE_ID,
  CONTROLLING_STAKE,
  DIVIDEND_RAISE_GROWTH_COST,
  DIVIDEND_RAISE_NEWS_IMPACT,
  DIVIDEND_RAISE_STEP,
  DIVIDEND_RAISE_TEMPLATE_ID,
  EPS_GROWTH_LIMITS,
  MAX_PAYOUT_RATIO,
  NEWS_ID_PREFIX,
} from '../config';
import { addNotice } from '../cards/hand';
import { absoluteTick } from '../clock';
import { isIndexFund } from '../market/instruments';
import { findCompany } from '../market/market';
import { roundMoney } from '../math';
import { createRng } from '../random/rng';
import { failure, success, type GameResult } from '../result';
import type { BoardDecision, BoardProposal, Company, GameState, NewsEvent, PlayerState } from '../types';

export type BoardProposalInput = { companyId: string; proposal: BoardProposal };

const PROPOSAL_NEWS: Record<BoardProposal, { templateId: string; impact: number }> = {
  RAISE_DIVIDEND: { templateId: DIVIDEND_RAISE_TEMPLATE_ID, impact: DIVIDEND_RAISE_NEWS_IMPACT },
  BUYBACK: { templateId: BUYBACK_TEMPLATE_ID, impact: BUYBACK_NEWS_IMPACT },
};

const PROPOSAL_EFFECTS: Record<BoardProposal, (company: Company) => Company> = {
  RAISE_DIVIDEND: raiseDividend,
  BUYBACK: buyBackShares,
};

export function ownershipStake(player: PlayerState, company: Company): number {
  const owned = player.holdings.find((holding) => holding.companyId === company.id)?.quantity ?? 0;
  return owned / company.sharesOutstanding;
}

export function hasBoardSeat(player: PlayerState, company: Company): boolean {
  return !isIndexFund(company.id) && ownershipStake(player, company) >= BOARD_SEAT_STAKE;
}

// Other directors back the motion a quarter of the time; the player's own votes add their stake on top.
export function approvalChance(stake: number): number {
  return stake >= CONTROLLING_STAKE ? 1 : Math.min(1, BOARD_BASE_SUPPORT + stake);
}

export function lastBoardDecision(player: PlayerState, companyId: string): BoardDecision | undefined {
  return player.boardDecisions.filter((decision) => decision.companyId === companyId).at(-1);
}

export function monthsUntilNextVote(player: PlayerState, companyId: string, month: number): number {
  const last = lastBoardDecision(player, companyId);
  if (!last) return 0;
  return Math.max(0, last.month + BOARD_COOLDOWN_MONTHS - month);
}

export function proposeToBoard(state: GameState, input: BoardProposalInput): GameResult<GameState> {
  const company = findCompany(state.market, input.companyId);
  if (!company) return failure('UNKNOWN_COMPANY');
  if (!hasBoardSeat(state.player, company)) return failure('NOT_ON_BOARD');
  if (monthsUntilNextVote(state.player, company.id, state.month) > 0) return failure('BOARD_COOLDOWN');
  const rng = createRng(state.rngState);
  const isApproved = rng.chance(approvalChance(ownershipStake(state.player, company)));
  const voted = recordDecision(state, { ...input, month: state.month, isApproved });
  const applied = isApproved ? applyProposal(voted, company, input.proposal) : voted;
  return success({ ...applied, rngState: rng.getState() });
}

function recordDecision(state: GameState, decision: BoardDecision): GameState {
  const player = { ...state.player, boardDecisions: [...state.player.boardDecisions, decision] };
  return addNotice(
    { ...state, player },
    {
      id: `${BOARD_NOTICE_PREFIX}${player.boardDecisions.length}`,
      kind: 'BOARD_VOTE',
      companyId: decision.companyId,
      proposal: decision.proposal,
      isApproved: decision.isApproved,
    },
  );
}

function applyProposal(state: GameState, company: Company, proposal: BoardProposal): GameState {
  const updated = PROPOSAL_EFFECTS[proposal](company);
  const companies = state.market.companies.map((candidate) =>
    candidate.id === company.id ? updated : candidate,
  );
  return publishBoardNews({ ...state, market: { ...state.market, companies } }, company.id, proposal);
}

function raiseDividend(company: Company): Company {
  return {
    ...company,
    payoutRatio: Math.min(MAX_PAYOUT_RATIO, company.payoutRatio + DIVIDEND_RAISE_STEP),
    epsGrowth: Math.max(EPS_GROWTH_LIMITS.min, company.epsGrowth - DIVIDEND_RAISE_GROWTH_COST),
  };
}

function buyBackShares(company: Company): Company {
  const remainingShare = 1 - BUYBACK_SHARE;
  return {
    ...company,
    sharesOutstanding: Math.round(company.sharesOutstanding * remainingShare),
    eps: roundMoney(company.eps / remainingShare),
  };
}

function publishBoardNews(state: GameState, companyId: string, proposal: BoardProposal): GameState {
  const news = buildBoardNews(state, companyId, proposal);
  return {
    ...state,
    nextNewsSequence: state.nextNewsSequence + 1,
    news: { ...state.news, active: [...state.news.active, news], history: [...state.news.history, news] },
  };
}

function buildBoardNews(state: GameState, companyId: string, proposal: BoardProposal): NewsEvent {
  const { templateId, impact } = PROPOSAL_NEWS[proposal];
  return {
    id: `${NEWS_ID_PREFIX}${state.nextNewsSequence}`,
    templateId,
    tone: 'POSITIVE',
    target: { kind: 'COMPANY', companyId },
    impact,
    halfLifeDays: BOARD_NEWS_HALF_LIFE_DAYS,
    publishedMonth: state.month,
    publishedDay: state.day,
    publishedTick: absoluteTick(state),
    earnings: null,
  };
}
