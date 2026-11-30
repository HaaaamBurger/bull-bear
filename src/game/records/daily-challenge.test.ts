import { describe, expect, it } from 'vitest';
import { DEFAULT_CATALOG } from '@/data';
import {
  createDailyChallengeGame,
  dailyChallengeKey,
  dailyChallengeProfessionId,
  dailyChallengeSeed,
} from './daily-challenge';

const DATE_KEY = '2026-11-30';

describe('daily challenge', () => {
  it('builds a key from the local date', () => {
    expect(dailyChallengeKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('derives a stable seed per date', () => {
    expect(dailyChallengeSeed(DATE_KEY)).toBe(dailyChallengeSeed(DATE_KEY));
    expect(dailyChallengeSeed(DATE_KEY)).not.toBe(dailyChallengeSeed('2026-12-01'));
  });

  it('picks a profession from the catalog', () => {
    const ids = DEFAULT_CATALOG.professions.map((profession) => profession.id);
    expect(ids).toContain(dailyChallengeProfessionId(DEFAULT_CATALOG, DATE_KEY));
  });

  it('creates the same starting game for everyone on the same day', () => {
    const first = createDailyChallengeGame(DEFAULT_CATALOG, DATE_KEY);
    const second = createDailyChallengeGame(DEFAULT_CATALOG, DATE_KEY);
    expect(second).toEqual(first);
    expect(first.challenge).toEqual({ dateKey: DATE_KEY });
  });
});
