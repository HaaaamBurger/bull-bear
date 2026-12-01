import type { Dictionary } from '../dictionary.types';

export const HUD_TEXTS: Dictionary['HUD_TEXTS'] = {
  cash: 'Cash',
  cashFlow: 'Flow / mo',
  inflation: 'Inflation',
  inflationHint:
    'Annual inflation. Your expenses and life events get this much pricier every month — your salary doesn’t.',
  perYear: '/yr',
  interestRate: 'Rate',
  interestRateHint:
    'Central bank rate. It rises when inflation is high: stocks get cheaper (indebted companies most), inflation slows down and cash earns more interest.',
  goal: 'Escape the rat race',
  goalPassive: 'Passive income',
  goalExpenses: 'Expenses',
  goalRemaining: 'Short by',
  goalPerMonth: '/mo',
  lifestyle: 'Lifestyle',
  lifestyleHint:
    'Frugal: living costs −15%, but breakdowns and bills happen more often. Lavish: +25%, but nasty surprises are half as likely.',
  lifestyleLabels: { FRUGAL: 'Frugal', BALANCED: 'Normal', LAVISH: 'Lavish' },
  market: 'Market',
  finances: 'Finances',
  soundIcon: '♪',
  mutedIcon: '♪̸',
  soundOn: 'Turn sound on',
  soundOff: 'Turn sound off',
};

export const CLOCK_TEXTS: Dictionary['CLOCK_TEXTS'] = {
  play: '▶',
  pause: '❚❚',
  playLabel: 'Start time',
  pauseLabel: 'Pause (space)',
  speedLabel: 'Speed',
  speedSuffix: 'x',
  daysToPayday: 'to payday',
  daysUnit: 'd',
  paused: 'PAUSED',
};

export const PHASE_LABELS: Dictionary['PHASE_LABELS'] = {
  BOOM: 'Boom',
  STABLE: 'Stable',
  RECESSION: 'Recession',
  CRASH: 'Crash',
};

export const MOOD_LABELS: Dictionary['MOOD_LABELS'] = {
  BULLISH: 'Bullish',
  NEUTRAL: 'Neutral',
  BEARISH: 'Bearish',
};

export const TOAST_TEXTS: Dictionary['TOAST_TEXTS'] = {
  paydayTitle: 'Payday',
  salary: 'Salary',
  passive: 'Dividends & rent',
  taxes: 'Dividend tax',
  cashInterest: 'Interest on cash',
  expenses: 'Expenses & loans',
  earningsTitle: 'Earnings from your portfolio',
};
