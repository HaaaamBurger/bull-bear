import type { Sector } from '@/game/types';

export const SECTOR_IDS = {
  TECH: 'tech',
  ENERGY: 'energy',
  BANKS: 'banks',
} as const;

export const SECTORS: Sector[] = [
  { id: SECTOR_IDS.TECH, fairPE: 20, volatility: 0.08, phaseSensitivity: 1.2 },
  { id: SECTOR_IDS.ENERGY, fairPE: 8, volatility: 0.06, phaseSensitivity: 0.8 },
  { id: SECTOR_IDS.BANKS, fairPE: 10, volatility: 0.05, phaseSensitivity: 1.5 },
];
