import type { NewsTone } from '@/game';

export const NEWS_TEXTS = {
  empty: 'Цього місяця поки що тихо',
  market: 'Ринок',
  earnings: 'Звіт',
} as const;

export const NEWS_TONE_ICONS: Record<NewsTone, string> = {
  POSITIVE: '▲',
  NEGATIVE: '▼',
  NEUTRAL: '●',
};
