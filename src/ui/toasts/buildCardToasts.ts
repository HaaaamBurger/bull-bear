import type { CardOutcome, Company, GameNotice } from '@/game';
import { formatMoney, formatSignedMoney } from '@/shared/format';
import { t } from '@/shared/i18n';
import type { Toast } from './toast.types';

function tickerOf(companies: Company[], companyId: string): string {
  return companies.find((company) => company.id === companyId)?.ticker ?? companyId;
}

function insiderMessage(outcome: Extract<CardOutcome, { type: 'INSIDER' }>, ticker: string): string {
  const texts = t().CARD_OUTCOME_TEXTS;
  const tip = outcome.isPositive
    ? texts.insiderPositive(ticker, outcome.delayDays)
    : texts.insiderNegative(ticker, outcome.delayDays);
  return outcome.fine > 0 ? `${tip} ${texts.insiderFine(formatMoney(outcome.fine))}` : tip;
}

function outcomeMessage(outcome: CardOutcome, companies: Company[]): string {
  const texts = t().CARD_OUTCOME_TEXTS;
  switch (outcome.type) {
    case 'ANALYST': {
      const ticker = tickerOf(companies, outcome.companyId);
      return outcome.predictedBeat ? texts.analystBeat(ticker) : texts.analystMiss(ticker);
    }
    case 'INSIDER':
      return insiderMessage(outcome, tickerOf(companies, outcome.companyId));
    case 'HEDGE':
      return texts.hedge(formatMoney(outcome.protectedValue), outcome.days);
    case 'LEVERAGE':
      return texts.leverage(formatMoney(outcome.amount), formatMoney(outcome.repayAmount), outcome.days);
    case 'FORECAST':
      return texts.forecast(t().PHASE_LABELS[outcome.phase]);
  }
}

export function buildCardOutcomeToast(sequence: number, outcome: CardOutcome, companies: Company[]): Toast {
  const isWarning = outcome.type === 'INSIDER' && outcome.fine > 0;
  return {
    id: `card-play-${sequence}`,
    title: `${t().CARD_OUTCOME_TEXTS.title}: ${t().CARD_INFO[outcome.type].name}`,
    message: outcomeMessage(outcome, companies),
    tone: isWarning ? 'down' : 'flat',
    lines: [],
  };
}

export function buildNoticeToast(notice: GameNotice): Toast {
  const texts = t().NOTICE_TEXTS;
  switch (notice.kind) {
    case 'CARD_DRAWN':
      return {
        id: notice.id,
        title: texts.cardDrawnTitle,
        message: t().CARD_INFO[notice.cardType].name,
        tone: 'up',
        lines: [],
      };
    case 'HEDGE_PAYOUT':
      return {
        id: notice.id,
        title: texts.hedgeTitle,
        message: texts.hedgePayout(formatSignedMoney(notice.amount)),
        tone: notice.amount > 0 ? 'up' : 'flat',
        lines: [],
      };
    case 'MARGIN_REPAID':
      return {
        id: notice.id,
        title: texts.marginTitle,
        message: texts.marginRepaid(formatMoney(notice.amount)),
        tone: 'down',
        lines: [],
      };
    case 'BOARD_VOTE':
      return buildBoardVoteToast(notice);
  }
}

function buildBoardVoteToast(notice: Extract<GameNotice, { kind: 'BOARD_VOTE' }>): Toast {
  const texts = t().NOTICE_TEXTS;
  return {
    id: notice.id,
    title: notice.isApproved ? texts.boardApprovedTitle : texts.boardRejectedTitle,
    message: t().BOARD_TEXTS.proposals[notice.proposal],
    tone: notice.isApproved ? 'up' : 'down',
    lines: [],
  };
}
