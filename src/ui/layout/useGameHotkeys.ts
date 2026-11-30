import { useEffect } from 'react';
import { HOTKEYS } from '@/shared/constants/clock';
import { INDEX_SELECTION_ID } from '@/shared/constants/selection';
import { playSound } from '@/shared/lib/sound';
import { useGameStore, type GameStore } from '@/store/game.store';

const TYPING_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

function isTyping(event: KeyboardEvent): boolean {
  const target = event.target as HTMLElement | null;
  return TYPING_TAGS.has(target?.tagName ?? '');
}

function isDialogOpen(state: GameStore): boolean {
  return state.tradeDialog !== null || state.isStatementOpen || state.game?.pendingLifeEvent != null;
}

function selectableIds(state: GameStore): string[] {
  return [INDEX_SELECTION_ID, ...(state.game?.market.companies.map((company) => company.id) ?? [])];
}

function moveSelection(state: GameStore, step: number) {
  const ids = selectableIds(state);
  const current = ids.indexOf(state.selectedCompanyId ?? INDEX_SELECTION_ID);
  const next = ids[(current + step + ids.length) % ids.length];
  if (next) state.selectCompany(next);
}

function openTrade(state: GameStore, mode: 'BUY' | 'SELL') {
  playSound('click');
  state.openTradeDialog(mode);
}

const ACTIONS: Record<string, (state: GameStore) => void> = {
  [HOTKEYS.buy]: (state) => openTrade(state, 'BUY'),
  [HOTKEYS.sell]: (state) => openTrade(state, 'SELL'),
  [HOTKEYS.previous]: (state) => moveSelection(state, -1),
  [HOTKEYS.next]: (state) => moveSelection(state, 1),
};

function handlePause(state: GameStore) {
  playSound('toggle');
  state.togglePause();
}

export function useGameHotkeys() {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isTyping(event) || event.ctrlKey || event.metaKey || event.altKey) return;
      const state = useGameStore.getState();
      if (event.key === HOTKEYS.pause && !isDialogOpen(state)) {
        event.preventDefault();
        return handlePause(state);
      }
      const action = ACTIONS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
      if (!action || isDialogOpen(state)) return;
      event.preventDefault();
      action(state);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}
