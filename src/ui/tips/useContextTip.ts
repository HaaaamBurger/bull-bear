import { useCallback, useMemo, useState } from 'react';
import { useGameStore } from '@/store/game.store';
import { useActiveGame, useCatalog } from '@/store/hooks';
import { buildTip, type Tip } from './buildTip';

export function useContextTip(): { tip: Tip | null; dismiss: (id: string) => void } {
  const game = useActiveGame();
  const catalog = useCatalog();
  const isPaused = useGameStore((state) => state.isPaused);
  const [dismissedIds, setDismissedIds] = useState<ReadonlySet<string>>(new Set());

  const tip = useMemo(
    () => buildTip({ game, catalog, isPaused }, dismissedIds),
    [game, catalog, isPaused, dismissedIds],
  );
  const dismiss = useCallback((id: string) => setDismissedIds((current) => new Set(current).add(id)), []);
  return { tip, dismiss };
}
