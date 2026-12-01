import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_CATALOG } from '@/data';
import {
  advanceTick,
  buyShares,
  changeLifestyle,
  createDailyChallengeGame,
  createNewGame,
  playCard,
  proposeToBoard,
  repayLiability,
  resolveLifeEvent,
  type BoardProposal,
  sellShares,
  type CardOutcome,
  type GameError,
  type GameResult,
  type GameState,
  type Lifestyle,
} from '@/game';
import { DEFAULT_GAME_SPEED, type GameSpeed } from '@/shared/constants/clock';
import { INDEX_SELECTION_ID } from '@/shared/constants/selection';
import { GAME_PERSIST_OPTIONS } from './gamePersistence';

export type TradeMode = 'BUY' | 'SELL';
export type TradeDialogState = { mode: TradeMode; companyId: string };

type GameStoreState = {
  game: GameState | null;
  selectedCompanyId: string | null;
  highlightedNewsId: string | null;
  tradeDialog: TradeDialogState | null;
  isStatementOpen: boolean;
  isPaused: boolean;
  speed: GameSpeed;
  lastError: GameError | null;
  lastCardPlay: CardPlayRecord | null;
};

export type CardPlayRecord = { sequence: number; outcome: CardOutcome };

type GameStoreActions = {
  startGame: (professionId: string) => void;
  startDailyChallenge: (dateKey: string) => void;
  restartGame: () => void;
  tick: () => void;
  togglePause: () => void;
  setSpeed: (speed: GameSpeed) => void;
  selectCompany: (companyId: string) => void;
  highlightNews: (newsId: string | null) => void;
  openTradeDialog: (mode: TradeMode, companyId?: string) => void;
  closeTradeDialog: () => void;
  executeTrade: (quantity: number) => void;
  chooseLifeEventOption: (choiceId: string) => void;
  repayLiability: (liabilityId: string) => void;
  setStatementOpen: (isOpen: boolean) => void;
  playActionCard: (cardId: string) => boolean;
  proposeToBoard: (companyId: string, proposal: BoardProposal) => void;
  setLifestyle: (lifestyle: Lifestyle) => void;
};

export type GameStore = GameStoreState & GameStoreActions;

const INITIAL_UI_STATE: Omit<GameStoreState, 'game' | 'speed'> = {
  selectedCompanyId: null,
  highlightedNewsId: null,
  tradeDialog: null,
  isStatementOpen: false,
  isPaused: true,
  lastError: null,
  lastCardPlay: null,
};

const createSeed = (): number => Date.now();

const initialStateFor = (game: GameState): Partial<GameStoreState> => ({
  ...INITIAL_UI_STATE,
  game,
  selectedCompanyId: game.market.companies[0]?.id ?? null,
});

export const useGameStore = create<GameStore>()(
  persist((set, get) => {
    const applyResult = (result: GameResult<GameState>, extra: Partial<GameStoreState> = {}): void => {
      if (!result.ok) {
        set({ lastError: result.error });
        return;
      }
      set({ game: result.value, lastError: null, ...extra });
    };

    return {
      game: null,
      speed: DEFAULT_GAME_SPEED,
      ...INITIAL_UI_STATE,

      startGame: (professionId) =>
        set(initialStateFor(createNewGame(DEFAULT_CATALOG, professionId, createSeed()))),
      startDailyChallenge: (dateKey) =>
        set(initialStateFor(createDailyChallengeGame(DEFAULT_CATALOG, dateKey))),
      restartGame: () => set({ ...INITIAL_UI_STATE, game: null }),
      tick: () => {
        const { game } = get();
        if (game) set({ game: advanceTick(game, DEFAULT_CATALOG) });
      },
      togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
      setSpeed: (speed) => set({ speed, isPaused: false }),
      selectCompany: (companyId) => set({ selectedCompanyId: companyId }),
      highlightNews: (newsId) => set({ highlightedNewsId: newsId }),
      openTradeDialog: (mode, companyId) => {
        const targetId = companyId ?? get().selectedCompanyId;
        if (targetId) set({ tradeDialog: { mode, companyId: targetId }, lastError: null });
      },
      closeTradeDialog: () => set({ tradeDialog: null, lastError: null }),
      executeTrade: (quantity) => {
        const { game, tradeDialog } = get();
        if (!game || !tradeDialog) return;
        const trade = tradeDialog.mode === 'BUY' ? buyShares : sellShares;
        applyResult(trade(game, tradeDialog.companyId, quantity), { tradeDialog: null });
      },
      chooseLifeEventOption: (choiceId) => {
        const { game } = get();
        if (game) applyResult(resolveLifeEvent(game, choiceId));
      },
      repayLiability: (liabilityId) => {
        const { game } = get();
        if (game) applyResult(repayLiability(game, liabilityId));
      },
      proposeToBoard: (companyId, proposal) => {
        const { game } = get();
        if (game) applyResult(proposeToBoard(game, { companyId, proposal }));
      },
      setLifestyle: (lifestyle) => {
        const { game } = get();
        if (game) applyResult(changeLifestyle(game, lifestyle));
      },
      setStatementOpen: (isOpen) => set({ isStatementOpen: isOpen, lastError: null }),
      playActionCard: (cardId) => {
        const { game, selectedCompanyId, lastCardPlay } = get();
        if (!game) return false;
        const targetCompanyId = selectedCompanyId === INDEX_SELECTION_ID ? null : selectedCompanyId;
        const result = playCard(game, DEFAULT_CATALOG, { cardId, targetCompanyId });
        if (!result.ok) {
          set({ lastError: result.error });
          return false;
        }
        const sequence = (lastCardPlay?.sequence ?? 0) + 1;
        set({
          game: result.value.state,
          lastError: null,
          lastCardPlay: { sequence, outcome: result.value.outcome },
        });
        return true;
      },
    };
  }, GAME_PERSIST_OPTIONS),
);
