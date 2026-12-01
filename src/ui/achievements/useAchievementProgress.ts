import { ACHIEVEMENT_IDS, type AchievementId } from '@/game';
import { useRecordsStore } from '@/store/records.store';

export type AchievementProgress = {
  unlocked: AchievementId[];
  unlockedCount: number;
  totalCount: number;
};

export function useAchievementProgress(): AchievementProgress {
  const stored = useRecordsStore((state) => state.unlockedAchievements);
  const unlocked = stored.filter((id) => ACHIEVEMENT_IDS.includes(id));
  return { unlocked, unlockedCount: unlocked.length, totalCount: ACHIEVEMENT_IDS.length };
}
