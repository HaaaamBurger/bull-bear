import { useMemo, useState } from 'react';
import { dailyChallengeKey, dailyChallengeProfessionId } from '@/game';
import { useCatalog } from '@/store/hooks';
import { useRecordsStore, type DailyResult } from '@/store/records.store';

export type DailyChallengeView = {
  dateKey: string;
  professionId: string;
  bestResult: DailyResult | null;
};

export function useDailyChallenge(): DailyChallengeView {
  const catalog = useCatalog();
  const [dateKey] = useState(() => dailyChallengeKey(new Date()));
  const bestResult = useRecordsStore((state) => state.bestDailyResults[dateKey] ?? null);
  const professionId = useMemo(() => dailyChallengeProfessionId(catalog, dateKey), [catalog, dateKey]);
  return { dateKey, professionId, bestResult };
}
