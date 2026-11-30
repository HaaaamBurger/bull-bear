import { ACHIEVEMENT_IDS, type AchievementId } from '@/game';
import { useRecordsStore } from '@/store/records.store';

export type AchievementProgress = {
  unlocked: AchievementId[];
  unlockedCount: number;
  totalCount: number;
};

export function useAchievementProgress(): AchievementProgress {
  const unlocked = useRecordsStore((state) => state.unlockedAchievements);
  return { unlocked, unlockedCount: unlocked.length, totalCount: ACHIEVEMENT_IDS.length };
}
