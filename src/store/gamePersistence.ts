import { createJSONStorage, type PersistOptions } from 'zustand/middleware';
import { DEFAULT_GAME_SPEED } from '@/shared/constants/clock';
import {
  GAME_STORAGE_KEY,
  GAME_STORAGE_VERSION,
  STORAGE_WRITE_INTERVAL_MS,
} from '@/shared/constants/storage';
import { createThrottledStorage } from '@/shared/lib/throttledStorage';
import type { GameStore } from './game.store';

type PersistedState = Pick<GameStore, 'game' | 'selectedCompanyId' | 'speed'>;

export const GAME_PERSIST_OPTIONS: PersistOptions<GameStore, PersistedState> = {
  name: GAME_STORAGE_KEY,
  version: GAME_STORAGE_VERSION,
  storage: createJSONStorage(() => createThrottledStorage(localStorage, STORAGE_WRITE_INTERVAL_MS)),
  partialize: (state): PersistedState => ({
    game: state.game,
    selectedCompanyId: state.selectedCompanyId,
    speed: state.speed,
  }),
  migrate: (): PersistedState => ({ game: null, selectedCompanyId: null, speed: DEFAULT_GAME_SPEED }),
};
