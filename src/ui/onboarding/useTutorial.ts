import { useMemo } from 'react';
import { useOnboardingStore } from './onboarding.store';
import styles from './Onboarding.module.css';
import { TUTORIAL_STEPS, unlockedPanels, type TutorialPanel, type TutorialStep } from './tutorial.steps';

export type TutorialView = {
  step: TutorialStep | null;
  stepIndex: number;
  isPanelLocked: (panel: TutorialPanel) => boolean;
  gateClass: (panel: TutorialPanel) => string;
};

const OPEN_VIEW: TutorialView = {
  step: null,
  stepIndex: -1,
  isPanelLocked: () => false,
  gateClass: () => '',
};

export function useTutorial(): TutorialView {
  const stepIndex = useOnboardingStore((state) => state.tutorialStep);
  return useMemo(() => {
    const step = stepIndex === null ? undefined : TUTORIAL_STEPS[stepIndex];
    if (stepIndex === null || !step) return OPEN_VIEW;
    const unlocked = unlockedPanels(stepIndex);
    const isPanelLocked = (panel: TutorialPanel) => !unlocked.has(panel);
    const gateClass = (panel: TutorialPanel) => {
      if (isPanelLocked(panel)) return styles.locked ?? '';
      return step.focus === panel ? (styles.focus ?? '') : '';
    };
    return { step, stepIndex, isPanelLocked, gateClass };
  }, [stepIndex]);
}

export function useIsTimeAllowed(): boolean {
  return !useTutorial().isPanelLocked('time');
}
