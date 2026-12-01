import type { LifeEventType } from '@/game';

export const STATEMENT_TEXTS = {
  income: 'Доходи',
  expenses: 'Витрати',
  assets: 'Активи',
  liabilities: 'Зобов’язання',
  salary: 'Зарплата',
  passiveIncome: 'Пасивний дохід',
  totalIncome: 'Загальний дохід',
  totalExpenses: 'Загальні витрати',
  cashFlow: 'Грошовий потік',
  cash: 'Готівка',
  portfolio: 'Портфель акцій',
  otherAssets: 'Інші активи',
  netWorth: 'Чистий капітал',
  totalLiabilities: 'Загальний борг',
  dividendsOf: 'Дивіденди',
  dividendTax: 'Податок на дивіденди',
  paymentOf: 'Платіж',
  lifestyleAdjustment: 'Стиль життя',
  repay: 'Погасити',
  openFull: 'Повна картка',
  close: 'Закрити',
  empty: '—',
} as const;

export const PORTFOLIO_TEXTS = {
  empty: 'Портфель порожній. Купіть акції — і щомісяця отримуватимете дивіденди.',
  ticker: 'Акція',
  quantity: 'К-сть',
  averagePrice: 'Сер. ціна',
  price: 'Ціна',
  value: 'Вартість',
  profit: 'P/L',
  dividend: 'Дивід. / міс',
  total: 'Разом',
  sellAll: 'Продати',
} as const;

export const LIFE_EVENT_TYPE_LABELS: Record<LifeEventType, string> = {
  EXPENSE: 'Витрата',
  OPPORTUNITY: 'Можливість',
  INCOME_CHANGE: 'Дохід',
};
