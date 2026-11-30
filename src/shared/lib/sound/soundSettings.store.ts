import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { SETTINGS_STORAGE_KEY } from '@/shared/constants/storage';

type SoundSettingsStore = {
  isMuted: boolean;
  toggleMute: () => void;
};

export const useSoundSettings = create<SoundSettingsStore>()(
  persist(
    (set) => ({
      isMuted: false,
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
    }),
    { name: SETTINGS_STORAGE_KEY, storage: createJSONStorage(() => localStorage) },
  ),
);
