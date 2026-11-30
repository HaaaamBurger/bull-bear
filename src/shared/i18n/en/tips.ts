import type { Dictionary } from '../dictionary.types';

export const TIP_TEXTS: Dictionary['TIP_TEXTS'] = {
  label: 'Tip',
  dismiss: 'Hide tip',
  start: 'Press ▶ or space to bring the market to life. Your salary arrives on its own at month end.',
  firstBuy:
    'Look for companies tagged “Cheap” and “High dividends”: they pay monthly and grow your net worth faster.',
  crash: 'Crash! Prices fall but dividends don’t. Buying now raises your yield.',
  earnings: (ticker: string, days: number) =>
    `${ticker} reports in ${days} d — the price may jump either way.`,
  idleCash: (cash: string) => `${cash} is sitting idle. Money that doesn’t work doesn’t grow.`,
  repay: (name: string, payment: string) =>
    `You can pay off “${name}” in Finances and cut expenses by ${payment}/mo.`,
  hotkeys: 'B — buy, S — sell, ↑ ↓ — switch companies, space — pause.',
};
