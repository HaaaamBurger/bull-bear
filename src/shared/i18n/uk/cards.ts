import type { ActionCardType, MarketPhase } from '@/game';

export type CardInfo = { name: string; icon: string; description: string };

export const CARD_INFO: Record<ActionCardType, CardInfo> = {
  ANALYST: {
    name: 'Аналітик',
    icon: '?',
    description: 'Скаже, чи наступний звіт обраної компанії буде кращим за прогноз. Точність 75%.',
  },
  INSIDER: {
    name: 'Інсайдер',
    icon: '!',
    description:
      'За 2–5 днів про обрану компанію вийде велика новина — і ви знаєте її напрям. 25% ризик штрафу 2 500 $.',
  },
  HEDGE: {
    name: 'Хедж',
    icon: '#',
    description: 'Страхує ваші поточні акції на 20 днів: якщо вони подешевшають, різницю повернуть.',
  },
  LEVERAGE: {
    name: 'Плече',
    icon: '×2',
    description:
      'Позика на суму вашого капіталу (від 5 000 $) на 20 днів. Повернути +3% — спишеться автоматично.',
  },
  FORECAST: {
    name: 'Макропрогноз',
    icon: '~',
    description: 'Показує, яка фаза ринку буде наступного місяця.',
  },
};

export const CARD_TEXTS = {
  empty: 'Карток немає. Нова приходить разом із зарплатою кожні 3 місяці.',
  play: 'Зіграти',
  playOn: (ticker: string) => `Зіграти на ${ticker}`,
  pickCompany: 'Оберіть компанію',
  activeTitle: 'Діють зараз',
  hedgeActive: (value: string, days: number) => `Хедж: захищено ${value}, ще ${days} дн.`,
  loanActive: (amount: string, days: number) => `Позика ${amount}: повернення через ${days} дн.`,
  handLimit: (count: number, max: number) => `${count} / ${max}`,
} as const;

export const CARD_OUTCOME_TEXTS = {
  analystBeat: (ticker: string) => `Аналітик: звіт ${ticker} буде КРАЩИМ за прогноз (точність 75%).`,
  analystMiss: (ticker: string) => `Аналітик: звіт ${ticker} буде ГІРШИМ за прогноз (точність 75%).`,
  insiderPositive: (ticker: string, days: number) =>
    `Інсайдер: через ${days} дн. ${ticker} отримає ДОБРУ новину.`,
  insiderNegative: (ticker: string, days: number) =>
    `Інсайдер: через ${days} дн. ${ticker} отримає ПОГАНУ новину.`,
  insiderFine: (fine: string) => `Регулятор помітив вас: штраф ${fine}.`,
  hedge: (value: string, days: number) => `Хедж: ${value} в акціях застраховано на ${days} дн.`,
  leverage: (amount: string, repay: string, days: number) =>
    `Плече: +${amount} на рахунку. Через ${days} дн. спишеться ${repay}.`,
  forecast: (phase: string) => `Макропрогноз: наступного місяця — ${phase}.`,
  title: 'Картку зіграно',
} as const;

export const NOTICE_TEXTS = {
  cardDrawnTitle: 'Нова картка',
  hedgeTitle: 'Хедж закінчився',
  hedgePayout: (amount: string) => `Виплата страховки: ${amount}`,
  marginTitle: 'Позику повернуто',
  marginRepaid: (amount: string) => `Списано ${amount}`,
  boardApprovedTitle: 'Рада директорів: «за»',
  boardRejectedTitle: 'Рада директорів: «проти»',
} as const;

export const INTEL_TEXTS = {
  analystBeat: 'Аналітик: звіт буде кращим за прогноз',
  analystMiss: 'Аналітик: звіт буде гіршим за прогноз',
  insiderPositive: (days: number) => `Інсайдер: добра новина через ${days} дн.`,
  insiderNegative: (days: number) => `Інсайдер: погана новина через ${days} дн.`,
  forecast: 'Прогноз',
} as const;

export const FORECAST_PHASE_PREFIX: Record<MarketPhase, string> = {
  BOOM: '↑',
  STABLE: '→',
  RECESSION: '↓',
  CRASH: '⇊',
};
