import { DAILY_PROFESSION_SALT } from '../config';
import { createRng } from '../random/rng';
import type { GameCatalog, GameState } from '../types';
import { createNewGame } from '../turn/new-game';

const FNV_OFFSET_BASIS = 0x811c9dc5;
const FNV_PRIME = 0x01000193;
const DATE_PART_LENGTH = 2;

const padDatePart = (value: number): string => String(value).padStart(DATE_PART_LENGTH, '0');

export function dailyChallengeKey(date: Date): string {
  return `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(date.getDate())}`;
}

export function dailyChallengeSeed(dateKey: string): number {
  let hash = FNV_OFFSET_BASIS;
  for (const character of dateKey) {
    hash = Math.imul(hash ^ character.charCodeAt(0), FNV_PRIME) >>> 0;
  }
  return hash;
}

export function dailyChallengeProfessionId(catalog: GameCatalog, dateKey: string): string {
  const rng = createRng(dailyChallengeSeed(dateKey) ^ DAILY_PROFESSION_SALT);
  return rng.pick(catalog.professions).id;
}

export function createDailyChallengeGame(catalog: GameCatalog, dateKey: string): GameState {
  const professionId = dailyChallengeProfessionId(catalog, dateKey);
  return createNewGame(catalog, professionId, dailyChallengeSeed(dateKey), { dateKey });
}
