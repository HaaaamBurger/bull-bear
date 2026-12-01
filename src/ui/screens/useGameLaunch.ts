import { useState } from 'react';
import { createRng } from '@/game';
import { useGameStore } from '@/store/game.store';
import { useCatalog } from '@/store/hooks';
import { useOnboardingStore } from '../onboarding/onboarding.store';

export type GameLaunch = { professionId: string; dailyKey: string | null };

export type GameLaunchControls = {
  launch: GameLaunch | null;
  launchRandomGame: () => void;
  launchDailyChallenge: (dailyKey: string, professionId: string) => void;
  cancelLaunch: () => void;
  startLaunchedGame: () => void;
};

export function useGameLaunch(): GameLaunchControls {
  const { professions } = useCatalog();
  const startGame = useGameStore((state) => state.startGame);
  const startDailyChallenge = useGameStore((state) => state.startDailyChallenge);
  const [launch, setLaunch] = useState<GameLaunch | null>(null);

  const startLaunchedGame = () => {
    if (!launch) return;
    useOnboardingStore.getState().startTutorialIfNew();
    if (launch.dailyKey) startDailyChallenge(launch.dailyKey);
    else startGame(launch.professionId);
  };

  return {
    launch,
    launchRandomGame: () =>
      setLaunch({ professionId: createRng(Date.now()).pick(professions).id, dailyKey: null }),
    launchDailyChallenge: (dailyKey, professionId) => setLaunch({ professionId, dailyKey }),
    cancelLaunch: () => setLaunch(null),
    startLaunchedGame,
  };
}
