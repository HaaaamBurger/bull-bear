import { beforeEach, describe, expect, it } from 'vitest';
import { useRecordsStore, type FinishedRun } from './records.store';

const DATE_KEY = '2026-11-30';
const RUN: FinishedRun = { dailyKey: DATE_KEY, score: 60, status: 'WON', achievements: ['FIRST_WIN'] };

describe('records store', () => {
  beforeEach(() => useRecordsStore.setState({ unlockedAchievements: [], bestDailyResults: {} }));

  it('unlocks each achievement once', () => {
    const { recordRun } = useRecordsStore.getState();
    recordRun(RUN);
    recordRun({ ...RUN, achievements: ['FIRST_WIN', 'DEBT_FREE'] });
    expect(useRecordsStore.getState().unlockedAchievements).toEqual(['FIRST_WIN', 'DEBT_FREE']);
  });

  it('keeps only the best daily score', () => {
    const { recordRun } = useRecordsStore.getState();
    recordRun(RUN);
    recordRun({ ...RUN, score: 40, status: 'LOST' });
    expect(useRecordsStore.getState().bestDailyResults[DATE_KEY]).toEqual({ score: 60, status: 'WON' });
    recordRun({ ...RUN, score: 75 });
    expect(useRecordsStore.getState().bestDailyResults[DATE_KEY]?.score).toBe(75);
  });

  it('does not store a daily result for a regular game', () => {
    useRecordsStore.getState().recordRun({ ...RUN, dailyKey: null });
    expect(useRecordsStore.getState().bestDailyResults).toEqual({});
  });
});
