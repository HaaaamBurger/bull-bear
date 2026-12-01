import type { Dictionary } from '../dictionary.types';

export const START_TEXTS: Dictionary['START_TEXTS'] = {
  subtitle: 'Escape the rat race: make your money work for you',
  newGame: 'New game',
  yourRole: 'Your role',
  drawingRole: 'Shuffling professions...',
  autoStart: 'The game starts in a moment',
  startNow: 'Start now',
  back: 'Back',
  goal: 'Goal: let passive income cover all your monthly expenses',
  salary: 'Salary',
  expenses: 'Expenses / mo',
  liabilities: 'Debt',
  cash: 'Starting cash',
  cashFlow: 'Cash flow',
  howToPlayTitle: 'How to play',
  replayOnboarding: 'Replay the tutorial',
  howToPlay: [
    'Market time runs on its own: a day lasts 15 seconds. Space pauses, 1x / 4x / 16x set the speed.',
    'Every month your salary arrives and expenses are paid automatically.',
    'Buy dividend stocks and businesses from deals — they pay you every month.',
    'You win when passive income (dividends + rent + business) covers all expenses: you are out of the rat race.',
  ],
};

export const GAME_OVER_TEXTS: Dictionary['GAME_OVER_TEXTS'] = {
  wonTitle: 'You escaped the rat race!',
  wonSubtitle: 'Your passive income now covers all your expenses.',
  lostTitle: 'Bankrupt',
  lostSubtitle: 'Your cash stayed negative for too long.',
  statsTitle: 'Game numbers',
  monthsPlayed: 'Months played',
  netWorth: 'Net worth',
  passiveIncome: 'Passive income / mo',
  bestTrade: 'Best trade',
  worstTrade: 'Worst trade',
  noTrades: 'No trades',
  score: 'Score',
  maxDrawdown: 'Max drawdown',
  indexReturn: 'Market index this game',
  dailyResult: 'Daily challenge',
  bestScore: 'Best today',
  newGame: 'New game',
};

export const RESULTS_TEXTS: Dictionary['RESULTS_TEXTS'] = {
  scoreTitle: 'Where the score came from',
  goalPoints: 'Goal: expenses covered',
  speedPoints: 'Speed of the win',
  resiliencePoints: 'Resilience: no deep drawdowns',
  journeyTitle: 'Net worth over the game',
  journeyStart: 'Start',
  journeyPeak: 'Peak',
  journeyEnd: 'End',
  incomeTitle: 'Income at the end',
  salary: 'Salary',
  dividends: 'Dividends after tax',
  deals: 'Businesses and property',
  expenses: 'Expenses and loans',
  coverage: 'Passive income covers expenses',
  insightsTitle: 'What shaped the result',
  insights: {
    CASH_RAN_OUT:
      'Cash stayed negative for too long. A cushion of 2–3 months of expenses gets you through breakdowns and bad months.',
    MARGIN_DEBT_LEFT:
      'A margin loan was left unpaid. Borrowed money does not count as escaping the rat race.',
    DEEP_DRAWDOWN:
      'Net worth fell by more than a third at some point. Several companies across sectors smooth out such drops.',
    NO_DEALS: 'You bought no business or property. Deals bring the most monthly income per dollar invested.',
    CONCENTRATED:
      'Almost the whole portfolio sat in one or two stocks: one bad headline hits all your capital.',
    LAVISH_LIFE:
      'The lavish lifestyle added a quarter to living costs every month — money that could have been working.',
    DEALS_PAID_OFF: 'Most of your passive income came from deals — rent and businesses.',
    DIVIDENDS_PAID_OFF: 'Most of your passive income came from stock dividends.',
  },
};
