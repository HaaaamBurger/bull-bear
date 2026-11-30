import type { AchievementId } from '@/game';

export type AchievementTier = 'bronze' | 'silver' | 'gold';

export type AchievementLook = {
  glyph: string;
  tier: AchievementTier;
};

export const ACHIEVEMENT_LOOKS: Record<AchievementId, AchievementLook> = {
  FIRST_WIN: { glyph: '$', tier: 'bronze' },
  BOARD_MEMBER: { glyph: '♜', tier: 'bronze' },
  DIVERSIFIED: { glyph: '▦', tier: 'bronze' },
  DAILY_FINISHER: { glyph: '◷', tier: 'bronze' },
  DEBT_FREE: { glyph: '✓', tier: 'silver' },
  PASSIVE_COVERS_EXPENSES: { glyph: '∞', tier: 'silver' },
  FAST_WIN: { glyph: '»', tier: 'gold' },
  MASTER_SCORE: { glyph: '★', tier: 'gold' },
};

export const TIER_CHEVRONS: Record<AchievementTier, number> = {
  bronze: 1,
  silver: 2,
  gold: 3,
};

export const LOCKED_GLYPH = '?';
