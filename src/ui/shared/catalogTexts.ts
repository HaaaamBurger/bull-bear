import type { Company, LifeEvent, LifeEventChoice, NewsEvent, NewsTone } from '@/game';
import { formatMoney } from '@/shared/format';
import { t } from '@/shared/i18n';

const PLACEHOLDERS = {
  company: '{company}',
  sector: '{sector}',
  eps: '{eps}',
  expected: '{expected}',
  cash: '{cash}',
  expense: '{expense}',
  income: '{income}',
} as const;
const EPS_DECIMALS = 2;

export const sectorName = (sectorId: string): string => t().SECTOR_NAMES[sectorId] ?? sectorId;
export const professionName = (professionId: string): string =>
  t().PROFESSION_NAMES[professionId] ?? professionId;
export const ledgerName = (nameKey: string): string => t().LEDGER_NAMES[nameKey] ?? nameKey;
export const companyDescription = (companyId: string): string => t().COMPANY_DESCRIPTIONS[companyId] ?? '';

export type LocalizedLifeEvent = {
  title: string;
  description: string;
  choiceLabel: (choiceId: string) => string;
};

export function localizeLifeEvent(event: LifeEvent): LocalizedLifeEvent {
  const texts = t().LIFE_EVENT_TEXTS[event.id];
  return {
    title: texts?.title ?? event.id,
    description: texts?.description ?? '',
    choiceLabel: (choiceId) =>
      fillChoiceAmounts(texts?.choices[choiceId] ?? choiceId, findChoice(event, choiceId)),
  };
}

function findChoice(event: LifeEvent, choiceId: string): LifeEventChoice | undefined {
  return event.choices.find((choice) => choice.id === choiceId);
}

function choiceCashAmount(choice: LifeEventChoice): number {
  return choice.effects.reduce((sum, effect) => (effect.kind === 'CASH' ? sum + effect.amount : sum), 0);
}

function choiceExpenseAmount(choice: LifeEventChoice): number {
  return choice.effects.reduce(
    (sum, effect) => (effect.kind === 'ADD_EXPENSE' ? sum + effect.expense.amount : sum),
    0,
  );
}

function choiceNetIncome(choice: LifeEventChoice): number {
  return choice.effects.reduce((sum, effect) => {
    if (effect.kind === 'ADD_ASSET') return sum + effect.asset.monthlyIncome;
    if (effect.kind === 'ADD_LIABILITY') return sum - effect.liability.monthlyPayment;
    return sum;
  }, 0);
}

function fillChoiceAmounts(label: string, choice: LifeEventChoice | undefined): string {
  if (!choice) return label;
  return label
    .replaceAll(PLACEHOLDERS.cash, formatMoney(Math.abs(choiceCashAmount(choice))))
    .replaceAll(PLACEHOLDERS.expense, formatMoney(choiceExpenseAmount(choice)))
    .replaceAll(PLACEHOLDERS.income, formatMoney(choiceNetIncome(choice)));
}

function earningsTemplate(tone: NewsTone): string {
  const headlines = t().EARNINGS_HEADLINES;
  if (tone === 'POSITIVE') return headlines.beat;
  if (tone === 'NEGATIVE') return headlines.miss;
  return headlines.inline;
}

function targetCompanyName(news: NewsEvent, companies: Company[]): string {
  const { target } = news;
  if (target.kind !== 'COMPANY') return '';
  return companies.find((company) => company.id === target.companyId)?.name ?? target.companyId;
}

export function newsHeadline(news: NewsEvent, companies: Company[]): string {
  const template = news.earnings
    ? earningsTemplate(news.tone)
    : (t().NEWS_HEADLINES[news.templateId] ?? news.templateId);
  const sector = news.target.kind === 'SECTOR' ? sectorName(news.target.sectorId) : '';
  return template
    .replace(PLACEHOLDERS.company, targetCompanyName(news, companies))
    .replace(PLACEHOLDERS.sector, sector)
    .replace(PLACEHOLDERS.eps, news.earnings?.eps.toFixed(EPS_DECIMALS) ?? '')
    .replace(PLACEHOLDERS.expected, news.earnings?.expectedEps.toFixed(EPS_DECIMALS) ?? '');
}
