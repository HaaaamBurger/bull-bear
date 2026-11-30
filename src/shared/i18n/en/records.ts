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
    FIRST_WIN: { name: 'First hundred', description: 'Reach the goal at least once.' },
    FAST_WIN: { name: 'Fast start', description: 'Win in 2 years or less.' },
    DEBT_FREE: { name: 'Debt free', description: 'Win with no debt at all.' },
    PASSIVE_COVERS_EXPENSES: {
      name: 'Financial freedom',
      description: 'Passive income covers all expenses.',
    },
    BOARD_MEMBER: { name: 'On the board', description: 'Make a proposal to a board of directors.' },
    DIVERSIFIED: { name: 'Spread the eggs', description: 'Hold 5 different positions.' },
    DAILY_FINISHER: { name: 'Daily habit', description: 'Finish a daily challenge.' },
    MASTER_SCORE: { name: 'Master', description: 'Score 85 points or more.' },
  },
};
