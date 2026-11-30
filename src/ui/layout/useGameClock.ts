import { useEffect } from 'react';
import { canAdvanceTime } from '@/game';
import { BASE_TICK_INTERVAL_MS } from '@/shared/constants/clock';
import { useGameStore } from '@/store/game.store';

export function useGameClock() {
  const isPaused = useGameStore((state) => state.isPaused);
  const speed = useGameStore((state) => state.speed);
  const isTimeFlowing = useGameStore((state) => state.game !== null && canAdvanceTime(state.game));
  const tick = useGameStore((state) => state.tick);

  useEffect(() => {
    if (isPaused || !isTimeFlowing) return;
    const timer = setInterval(tick, BASE_TICK_INTERVAL_MS / speed);
    return () => clearInterval(timer);
  }, [isPaused, isTimeFlowing, speed, tick]);
}
