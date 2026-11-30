import type { Dictionary } from '../dictionary.types';

export const APP_TITLE: Dictionary['APP_TITLE'] = 'BullBear';

export const COMMON_TEXTS: Dictionary['COMMON_TEXTS'] = {
  close: 'Close',
  restart: 'Start over',
  restartIcon: '↺',
  restartConfirm: 'Start a new game? Current progress will be lost.',
};

export const ERROR_TEXTS: Dictionary['ERROR_TEXTS'] = {
  INVALID_QUANTITY: 'Enter a whole positive number of shares.',
  UNKNOWN_COMPANY: 'Company not found.',
  INSUFFICIENT_FUNDS: 'Not enough cash.',
  INSUFFICIENT_SHARES: 'Not enough shares to sell.',
  UNKNOWN_LIABILITY: 'Loan not found.',
  UNKNOWN_CHOICE: 'Unknown option.',
  NO_PENDING_EVENT: 'No active event.',
  UNKNOWN_CARD: 'That card is not in your hand.',
  TARGET_REQUIRED: 'Pick a company first.',
  NOTHING_TO_HEDGE: 'You have no stocks to protect.',
  NOT_ON_BOARD: 'You need at least 20% of the company to vote.',
  BOARD_COOLDOWN: 'The board has already voted this quarter.',
};

export const PANEL_TITLES: Dictionary['PANEL_TITLES'] = {
  companies: 'Companies',
  company: 'Company',
  news: 'News',
  statement: 'Financial statement',
  portfolio: 'My portfolio',
  cards: 'Action cards',
};

export const PANEL_ICONS: Dictionary['PANEL_ICONS'] = {
  companies: '≡',
  company: '◆',
  index: '∑',
  news: '!',
  portfolio: '▣',
  statement: '$',
  cards: '♠',
};
