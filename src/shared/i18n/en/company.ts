import type { Dictionary } from '../dictionary.types';

export const COMPANY_TEXTS: Dictionary['COMPANY_TEXTS'] = {
  ownedShares: 'You own',
  sharesUnit: 'sh.',
  profit: 'P/L',
  monthlyDividend: 'dividends / mo',
  buy: 'Buy',
  sell: 'Sell',
  noSelection: 'Pick a company from the list',
  dayChange: 'today',
  averagePriceLine: 'my price',
};

export const METRIC_TEXTS: Dictionary['METRIC_TEXTS'] = {
  pe: {
    label: 'P/E',
    hint: 'Price ÷ earnings per share. How many years of profit the price costs. Below normal means cheap.',
  },
  normalPe: 'normal',
  eps: {
    label: 'Earnings / share',
    hint: 'Yearly profit per share (EPS). Dividends and fair price depend on it.',
  },
  growth: 'growth',
  perYear: '/yr',
  dividend: {
    label: 'Dividend / yr',
    hint: 'What the company pays per share each year, paid out monthly. It does not fall with the price.',
  },
  yield: 'yield',
  marketCap: { label: 'Market cap', hint: 'What the whole company is worth: price × number of shares.' },
  debt: { label: 'Debt', hint: 'Companies with lots of debt suffer more in a downturn.' },
  earnings: {
    label: 'Next report',
    hint: 'Each quarter the company reports profit. Beating the forecast lifts the price, missing it drops it.',
  },
  inDays: 'in',
  daysUnit: 'd',
  lastSurprise: 'last',
  vsForecast: 'vs forecast',
};

export const VALUATION_LABELS: Dictionary['VALUATION_LABELS'] = {
  CHEAP: 'Cheap',
  FAIR: 'Fair price',
  EXPENSIVE: 'Expensive',
};

export const DEBT_LABELS: Dictionary['DEBT_LABELS'] = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
};

export const VERDICT_TEXTS: Dictionary['VERDICT_TEXTS'] = {
  highDividend: 'High dividends',
  noDividend: 'No dividends',
  fastGrowth: 'Fast growth',
  shrinking: 'Profit shrinking',
  highDebt: 'Heavy debt',
};

export const TRADE_TEXTS: Dictionary['TRADE_TEXTS'] = {
  buyTitle: 'Buy',
  sellTitle: 'Sell',
  quantity: 'Shares',
  capitalGainsTax: 'Capital gains tax',
  max: 'Max',
  price: 'Price',
  gross: 'Amount',
  commission: 'Commission',
  total: 'Total',
  cashAfter: 'Cash after',
  confirmBuy: 'Confirm purchase',
  confirmSell: 'Confirm sale',
  cancel: 'Cancel',
  impactTitle: 'What this changes',
  passiveChange: 'Passive income',
  perMonth: '/mo',
  realizedProfit: 'Trade profit',
  averagePrice: 'Average fill price',
  priceMove: 'Price after the trade',
  ownership: 'Stake in the company',
  boardSeatHint: '{threshold}+ gets you a board seat',
  arrow: '→',
};

export const QUICK_AMOUNTS: Dictionary['QUICK_AMOUNTS'] = [
  { label: '25%', fraction: 0.25 },
  { label: '50%', fraction: 0.5 },
  { label: 'Max', fraction: 1 },
];

export const BOARD_TEXTS: Dictionary['BOARD_TEXTS'] = {
  title: 'Board of directors',
  stake: 'Your stake',
  seatProgress: 'Towards a board seat',
  noSeatHint: (threshold: string) => `Own ${threshold} of the company to get a board seat and vote.`,
  seatHint: 'You have a board seat. Once a quarter you can put a motion to a vote.',
  approvalChance: (chance: string) => `Chance the board backs it: ${chance}`,
  cooldown: (months: number) => `Next vote in ${months} mo.`,
  proposals: {
    RAISE_DIVIDEND: 'Raise the dividend: 10% more of profit goes to shareholders, growth slows a little',
    BUYBACK: 'Share buyback: the company retires 5% of its shares, earnings per share rise',
  },
  actions: {
    RAISE_DIVIDEND: 'Raise dividend',
    BUYBACK: 'Buy back shares',
  },
};

export const DRIVER_TEXTS: Dictionary['DRIVER_TEXTS'] = {
  title: (days: number) => `Why the price moved over ${days} days`,
  phase: (phase: string) => `Market phase: ${phase}`,
  undervalued: 'Trades below fair value — pulled upward',
  overvalued: 'Trades above fair value — pulled downward',
  noise: 'Random market swings',
  quiet: 'The price barely moved',
};
