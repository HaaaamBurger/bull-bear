import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { ONBOARDING_STORAGE_KEY } from '@/shared/constants/storage';
import { TUTORIAL_STEPS } from './tutorial.steps';

type OnboardingStore = {
  isIntroSeen: boolean;
  isTutorialDone: boolean;
  tutorialStep: number | null;
  finishIntro: () => void;
  replayIntro: () => void;
  startTutorialIfNew: () => void;
  replayTutorial: () => void;
  advanceTutorial: () => void;
  skipTutorial: () => void;
};

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set, get) => ({
      isIntroSeen: false,
      isTutorialDone: false,
      tutorialStep: null,
      finishIntro: () => set({ isIntroSeen: true }),
      replayIntro: () => set({ isIntroSeen: false }),
      startTutorialIfNew: () => set({ tutorialStep: get().isTutorialDone ? null : 0 }),
      replayTutorial: () => set({ isTutorialDone: false }),
      advanceTutorial: () => {
        const { tutorialStep } = get();
        if (tutorialStep === null) return;
        const next = tutorialStep + 1;
        if (next >= TUTORIAL_STEPS.length) set({ tutorialStep: null, isTutorialDone: true });
        else set({ tutorialStep: next });
      },
      skipTutorial: () => set({ tutorialStep: null, isTutorialDone: true }),
    }),
    { name: ONBOARDING_STORAGE_KEY, storage: createJSONStorage(() => localStorage) },
  ),
);
