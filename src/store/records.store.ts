import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AchievementId, GameStatus } from '@/game';
import { RECORDS_STORAGE_KEY, RECORDS_STORAGE_VERSION } from '@/shared/constants/storage';

export type DailyResult = { score: number; status: GameStatus };

export type FinishedRun = {
  dailyKey: string | null;
  score: number;
  status: GameStatus;
  achievements: AchievementId[];
};

type RecordsState = {
  unlockedAchievements: AchievementId[];
  bestDailyResults: Record<string, DailyResult>;
  recordRun: (run: FinishedRun) => void;
};

function mergeAchievements(unlocked: AchievementId[], earned: AchievementId[]): AchievementId[] {
  const fresh = earned.filter((id) => !unlocked.includes(id));
  return fresh.length === 0 ? unlocked : [...unlocked, ...fresh];
}

function mergeDailyResult(
  results: Record<string, DailyResult>,
  { dailyKey, score, status }: FinishedRun,
): Record<string, DailyResult> {
  if (!dailyKey) return results;
  const previous = results[dailyKey];
  if (previous && previous.score >= score) return results;
  return { ...results, [dailyKey]: { score, status } };
}

export const useRecordsStore = create<RecordsState>()(
  persist(
    (set) => ({
      unlockedAchievements: [],
      bestDailyResults: {},
      recordRun: (run) =>
        set((state) => ({
          unlockedAchievements: mergeAchievements(state.unlockedAchievements, run.achievements),
          bestDailyResults: mergeDailyResult(state.bestDailyResults, run),
        })),
    }),
    {
      name: RECORDS_STORAGE_KEY,
      version: RECORDS_STORAGE_VERSION,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ unlockedAchievements, bestDailyResults }) => ({
        unlockedAchievements,
        bestDailyResults,
      }),
    },
  ),
);
