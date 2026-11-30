import type { GameError } from '@/game';

export const APP_TITLE = 'BullBear';

export const COMMON_TEXTS = {
  close: 'Закрити',
  restart: 'Почати заново',
  restartIcon: '↺',
  restartConfirm: 'Почати нову гру? Поточний прогрес буде втрачено.',
} as const;

export const ERROR_TEXTS: Record<GameError, string> = {
  INVALID_QUANTITY: 'Вкажіть ціле додатне число акцій.',
  UNKNOWN_COMPANY: 'Компанію не знайдено.',
  INSUFFICIENT_FUNDS: 'Недостатньо коштів.',
  INSUFFICIENT_SHARES: 'Недостатньо акцій для продажу.',
  UNKNOWN_LIABILITY: 'Борг не знайдено.',
  UNKNOWN_CHOICE: 'Невідомий варіант.',
  NO_PENDING_EVENT: 'Немає активної події.',
  UNKNOWN_CARD: 'Такої картки немає в руці.',
  TARGET_REQUIRED: 'Спершу оберіть компанію.',
  NOTHING_TO_HEDGE: 'Немає акцій, які можна застрахувати.',
  NOT_ON_BOARD: 'Щоб голосувати, потрібно мати щонайменше 20% акцій компанії.',
  BOARD_COOLDOWN: 'Рада вже голосувала цього кварталу.',
};

export const PANEL_TITLES = {
  companies: 'Компанії',
  company: 'Компанія',
  news: 'Новини',
  statement: 'Фінансова картка',
  portfolio: 'Мій портфель',
  cards: 'Картки дій',
} as const;

export const PANEL_ICONS = {
  companies: '≡',
  company: '◆',
  index: '∑',
  news: '!',
  portfolio: '▣',
  statement: '$',
  cards: '♠',
} as const;
