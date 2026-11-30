import type { Dictionary } from '../dictionary.types';

export const CARD_INFO: Dictionary['CARD_INFO'] = {
  ANALYST: {
    name: 'Analyst',
    icon: '?',
    description: 'Tells whether the chosen company’s next report will beat the forecast. 75% accurate.',
  },
  INSIDER: {
    name: 'Insider',
    icon: '!',
    description:
      'Within 2–5 days big news hits the chosen company — and you know which way. 25% risk of a $2,500 fine.',
  },
  HEDGE: {
    name: 'Hedge',
    icon: '#',
    description: 'Insures your current stocks for 20 days: if they get cheaper, the difference is paid back.',
  },
  LEVERAGE: {
    name: 'Leverage',
    icon: '×2',
    description: 'A loan the size of your net worth (at least $5,000) for 20 days. Repaid automatically +3%.',
  },
  FORECAST: {
    name: 'Macro forecast',
    icon: '~',
    description: 'Shows which market phase comes next month.',
  },
};

export const CARD_TEXTS: Dictionary['CARD_TEXTS'] = {
  empty: 'No cards. A new one arrives with your salary every 3 months.',
  play: 'Play',
  playOn: (ticker: string) => `Play on ${ticker}`,
  pickCompany: 'Pick a company',
  activeTitle: 'Active now',
  hedgeActive: (value: string, days: number) => `Hedge: ${value} protected, ${days} d left`,
  loanActive: (amount: string, days: number) => `Loan ${amount}: repaid in ${days} d`,
  handLimit: (count: number, max: number) => `${count} / ${max}`,
};

export const CARD_OUTCOME_TEXTS: Dictionary['CARD_OUTCOME_TEXTS'] = {
  analystBeat: (ticker: string) => `Analyst: ${ticker} will BEAT the forecast (75% accurate).`,
  analystMiss: (ticker: string) => `Analyst: ${ticker} will MISS the forecast (75% accurate).`,
  insiderPositive: (ticker: string, days: number) => `Insider: in ${days} d ${ticker} gets GOOD news.`,
  insiderNegative: (ticker: string, days: number) => `Insider: in ${days} d ${ticker} gets BAD news.`,
  insiderFine: (fine: string) => `The regulator noticed you: ${fine} fine.`,
  hedge: (value: string, days: number) => `Hedge: ${value} of stock insured for ${days} d.`,
  leverage: (amount: string, repay: string, days: number) =>
    `Leverage: +${amount} cash. ${repay} is due in ${days} d.`,
  forecast: (phase: string) => `Macro forecast: next month — ${phase}.`,
  title: 'Card played',
};

export const NOTICE_TEXTS: Dictionary['NOTICE_TEXTS'] = {
  cardDrawnTitle: 'New card',
  hedgeTitle: 'Hedge expired',
  hedgePayout: (amount: string) => `Insurance payout: ${amount}`,
  marginTitle: 'Loan repaid',
  marginRepaid: (amount: string) => `Charged ${amount}`,
  boardApprovedTitle: 'Board vote: approved',
  boardRejectedTitle: 'Board vote: rejected',
};

export const INTEL_TEXTS: Dictionary['INTEL_TEXTS'] = {
  analystBeat: 'Analyst: report will beat the forecast',
  analystMiss: 'Analyst: report will miss the forecast',
  insiderPositive: (days: number) => `Insider: good news in ${days} d`,
  insiderNegative: (days: number) => `Insider: bad news in ${days} d`,
  forecast: 'Forecast',
};

export const FORECAST_PHASE_PREFIX: Dictionary['FORECAST_PHASE_PREFIX'] = {
  BOOM: '↑',
  STABLE: '→',
  RECESSION: '↓',
  CRASH: '⇊',
};
