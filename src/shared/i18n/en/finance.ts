import type { Dictionary } from '../dictionary.types';

export const STATEMENT_TEXTS: Dictionary['STATEMENT_TEXTS'] = {
  income: 'Income',
  expenses: 'Expenses',
  assets: 'Assets',
  liabilities: 'Liabilities',
  salary: 'Salary',
  passiveIncome: 'Passive income',
  totalIncome: 'Total income',
  totalExpenses: 'Total expenses',
  cashFlow: 'Cash flow',
  cash: 'Cash',
  portfolio: 'Stock portfolio',
  otherAssets: 'Other assets',
  netWorth: 'Net worth',
  totalLiabilities: 'Total debt',
  dividendTax: 'Dividend tax',
  dividendsOf: 'Dividends',
  paymentOf: 'Payment',
  lifestyleAdjustment: 'Lifestyle',
  repay: 'Pay off',
  openFull: 'Full statement',
  close: 'Close',
  empty: '—',
};

export const PORTFOLIO_TEXTS: Dictionary['PORTFOLIO_TEXTS'] = {
  empty: 'Your portfolio is empty. Buy stocks and collect dividends every month.',
  ticker: 'Stock',
  quantity: 'Qty',
  averagePrice: 'Avg price',
  price: 'Price',
  value: 'Value',
  profit: 'P/L',
  dividend: 'Div. / mo',
  total: 'Total',
  sellAll: 'Sell',
};

export const LIFE_EVENT_TYPE_LABELS: Dictionary['LIFE_EVENT_TYPE_LABELS'] = {
  EXPENSE: 'Expense',
  OPPORTUNITY: 'Opportunity',
  INCOME_CHANGE: 'Income',
};
