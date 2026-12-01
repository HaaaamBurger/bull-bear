import { useEffect } from 'react';
import { useGameStore, type GameStore } from '@/store/game.store';
import { useOnboardingStore } from './onboarding.store';
import { TUTORIAL_STEPS, type TutorialCompletion } from './tutorial.steps';

type Baseline = { selectedCompanyId: string | null; holdingsCount: number; month: number };

type CompletionCheck = (state: GameStore, baseline: Baseline) => boolean;

const COMPLETION_CHECKS: Record<Exclude<TutorialCompletion, 'NEXT'>, CompletionCheck> = {
  COMPANY_SELECTED: (state, baseline) => state.selectedCompanyId !== baseline.selectedCompanyId,
  SHARES_BOUGHT: (state, baseline) => (state.game?.player.holdings.length ?? 0) > baseline.holdingsCount,
  TIME_STARTED: (state) => !state.isPaused,
  MONTH_PASSED: (state, baseline) => (state.game?.month ?? 0) > baseline.month,
};

function baselineOf(state: GameStore): Baseline {
  return {
    selectedCompanyId: state.selectedCompanyId,
    holdingsCount: state.game?.player.holdings.length ?? 0,
    month: state.game?.month ?? 0,
  };
}

export function useTutorialWatcher() {
  const stepIndex = useOnboardingStore((state) => state.tutorialStep);
  const advanceTutorial = useOnboardingStore((state) => state.advanceTutorial);

  useEffect(() => {
    const completion = stepIndex === null ? 'NEXT' : TUTORIAL_STEPS[stepIndex]?.completion;
    if (!completion || completion === 'NEXT') return;
    const check = COMPLETION_CHECKS[completion];
    const baseline = baselineOf(useGameStore.getState());
    if (check(useGameStore.getState(), baseline)) return advanceTutorial();
    let isCompleted = false;
    return useGameStore.subscribe((state) => {
      if (isCompleted || !check(state, baseline)) return;
      isCompleted = true;
      advanceTutorial();
    });
  }, [stepIndex, advanceTutorial]);
}
