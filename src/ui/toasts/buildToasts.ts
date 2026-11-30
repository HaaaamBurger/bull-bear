import { EARNINGS_TEMPLATE_ID, type MonthlySettlement, type NewsEvent } from '@/game';
import { t } from '@/shared/i18n';
import { formatSignedMoney, toneOf } from '@/shared/format';
import type { Toast } from './toast.types';

const TONE_BY_NEWS: Record<NewsEvent['tone'], Toast['tone']> = {
  POSITIVE: 'up',
  NEGATIVE: 'down',
  NEUTRAL: 'flat',
};

export function buildPaydayToast(settlement: MonthlySettlement): Toast {
  const passive = settlement.dividends + settlement.assetIncome;
  const expenses = settlement.livingExpenses + settlement.liabilityPayments;
  return {
    id: `payday-${settlement.month}`,
    title: `${t().TOAST_TEXTS.paydayTitle}: ${formatSignedMoney(settlement.cashFlow)}`,
    tone: toneOf(settlement.cashFlow),
    lines: [
      { label: t().TOAST_TEXTS.salary, value: formatSignedMoney(settlement.salary) },
      { label: t().TOAST_TEXTS.passive, value: formatSignedMoney(passive), tone: 'up' },
      { label: t().TOAST_TEXTS.expenses, value: formatSignedMoney(-expenses), tone: 'down' },
      ...interestLines(settlement),
      ...taxLines(settlement),
    ],
  };
}

function interestLines(settlement: MonthlySettlement): Toast['lines'] {
  if (settlement.cashInterest <= 0) return [];
  return [
    { label: t().TOAST_TEXTS.cashInterest, value: formatSignedMoney(settlement.cashInterest), tone: 'up' },
  ];
}

function taxLines(settlement: MonthlySettlement): Toast['lines'] {
  if (settlement.dividendTax <= 0) return [];
  return [{ label: t().TOAST_TEXTS.taxes, value: formatSignedMoney(-settlement.dividendTax), tone: 'down' }];
}

export function isOwnedEarnings(news: NewsEvent, ownedCompanyIds: Set<string>): boolean {
  return (
    news.templateId === EARNINGS_TEMPLATE_ID &&
    news.target.kind === 'COMPANY' &&
    ownedCompanyIds.has(news.target.companyId)
  );
}

export function buildEarningsToast(news: NewsEvent, headline: string): Toast {
  return {
    id: `earnings-${news.id}`,
    title: t().TOAST_TEXTS.earningsTitle,
    message: headline,
    tone: TONE_BY_NEWS[news.tone],
    lines: [],
  };
}
