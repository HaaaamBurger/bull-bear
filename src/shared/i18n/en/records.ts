import type { Dictionary } from '../dictionary.types';

export const DAILY_TEXTS: Dictionary['DAILY_TEXTS'] = {
  title: 'Daily challenge',
  profession: "Today's profession",
  bestScore: 'Your best',
  noResult: 'Not played yet',
  play: 'Play the challenge',
  replay: 'Play again',
};

export const ACHIEVEMENT_TEXTS: Dictionary['ACHIEVEMENT_TEXTS'] = {
  title: 'Achievements',
  newlyUnlocked: 'New achievements',
  items: {
    FIRST_WIN: { name: 'Financial freedom', description: 'Escape the rat race at least once.' },
    FAST_WIN: { name: 'Fast start', description: 'Win in 2 years or less.' },
    DEBT_FREE: { name: 'Debt free', description: 'Win with no debt at all.' },
    DEAL_MAKER: {
      name: 'Landlord',
      description: 'Own three businesses or properties at the same time.',
    },
    BOARD_MEMBER: { name: 'On the board', description: 'Make a proposal to a board of directors.' },
    DIVERSIFIED: { name: 'Spread the eggs', description: 'Hold 5 different positions.' },
    DAILY_FINISHER: { name: 'Daily habit', description: 'Finish a daily challenge.' },
    MASTER_SCORE: { name: 'Master', description: 'Score 85 points or more.' },
  },
};
