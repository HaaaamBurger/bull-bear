import type { Dictionary } from '../dictionary.types';

export const TUTORIAL_TEXTS: Dictionary['TUTORIAL_TEXTS'] = {
  mentor: 'Dan, your mentor',
  stepCounter: (current: number, total: number) => `Step ${current} of ${total}`,
  next: 'Next',
  finish: 'Let’s go!',
  skip: 'Skip tutorial',
  waiting: 'Do this to continue',
  steps: {
    GOAL: 'This is your goal. Right now you live paycheck to paycheck — that is the rat race. You escape it when passive income covers all your monthly expenses.',
    PICK_COMPANY: 'On the left are the listed companies. Click any of them to take a closer look.',
    COMPANY:
      'Everything about the company is here: its valuation (cheap or expensive), the price chart and dividends — money it pays shareholders every month.',
    BUY: 'Buy a few shares: the “Buy” button or the B key. A dividend company starts paying you this very month.',
    PORTFOLIO:
      'Your shares are now in the portfolio. It shows what they are worth and how much dividend they bring.',
    TIME: 'Time is frozen for now. Start it with ▶ or Space. A day lasts 15 seconds; 4x and 16x speed it up.',
    NEWS: 'News moves prices. Under the company chart you can see why the price moved: news, the market phase or just random swings.',
    PAYDAY:
      'Wait for the month to end: your salary arrives, expenses are paid, and sometimes an event or a good deal shows up. You can speed time up to 16x.',
    LIFESTYLE:
      'Deals — businesses and property — are the fastest road to passive income. Lifestyle changes your expenses: frugal is cheaper but brings more nasty surprises.',
    CARDS: 'Last thing — action cards: analyst, insider, hedge. Now you know it all. Escape the rat race!',
  },
};

export const INTRO_TEXTS: Dictionary['INTRO_TEXTS'] = {
  booting: [
    'BULLBEAR OS v2.0',
    'Memory check... OK',
    'Connecting to the exchange... OK',
    'Loading desktop...',
  ],
  skip: 'Skip',
  mailIcon: 'Mail',
  terminalIcon: 'Terminal',
  newMail: '1 new message',
  mailFrom: 'From: Dan',
  mailSubject: 'Subject: Time to get out',
  mailBody: [
    'Hey! I see you are counting days to payday again.',
    'Your salary arrives and goes straight to rent, food and loans. That is the rat race: you run every month and never move.',
    'There is one way out — assets that pay you every month: dividend stocks, rentals, small businesses. Once their income covers your expenses, you are free.',
    'I set up a trading terminal for you. Open it and I will show you where to start.',
  ],
  openTerminal: 'Open terminal',
  terminalLocked: 'Read your mail first',
};
