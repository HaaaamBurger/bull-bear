import type { Dictionary } from '../dictionary.types';

export const START_TEXTS: Dictionary['START_TEXTS'] = {
  subtitle: 'A stock market race to your first hundred grand',
  newGame: 'New game',
  yourRole: 'Your role',
  drawingRole: 'Shuffling professions...',
  autoStart: 'The game starts in a moment',
  startNow: 'Start now',
  back: 'Back',
  goal: 'Goal: be the first to reach $100,000 net worth',
  salary: 'Salary',
  expenses: 'Expenses / mo',
  liabilities: 'Debt',
  cash: 'Starting cash',
  cashFlow: 'Cash flow',
  howToPlayTitle: 'How to play',
  howToPlay: [
    'Market time runs on its own: a day lasts 15 seconds. Space pauses, 1x / 4x / 16x set the speed.',
    'Every month your salary arrives and expenses are paid automatically.',
    'Buy stocks: cheap companies with dividends pay you every month.',
    'You win when your net worth (cash + stocks + property − debt) reaches $100,000.',
  ],
};

export const GAME_OVER_TEXTS: Dictionary['GAME_OVER_TEXTS'] = {
  wonTitle: 'Goal reached!',
  wonSubtitle: 'Your net worth hit $100,000.',
  lostTitle: 'Bankrupt',
  lostSubtitle: 'Your cash stayed negative for too long.',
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
