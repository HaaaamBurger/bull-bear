import { useEffect, useMemo, useState } from 'react';
import { earnedAchievements, type AchievementId, type RunStats } from '@/game';
import { useActiveGame } from '@/store/hooks';
import { useRecordsStore } from '@/store/records.store';

export function useRecordFinishedRun(stats: RunStats): AchievementId[] {
  const game = useActiveGame();
  const recordRun = useRecordsStore((state) => state.recordRun);
  const [unlockedBefore] = useState(() => useRecordsStore.getState().unlockedAchievements);
  const earned = useMemo(() => earnedAchievements(game, stats), [game, stats]);
  const dailyKey = game.challenge?.dateKey ?? null;

  useEffect(() => {
    recordRun({ dailyKey, score: stats.score, status: game.status, achievements: earned });
  }, [recordRun, dailyKey, stats.score, game.status, earned]);

  return useMemo(() => earned.filter((id) => !unlockedBefore.includes(id)), [earned, unlockedBefore]);
}
