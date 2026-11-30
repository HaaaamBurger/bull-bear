import { useGameStore } from '@/store/game.store';
import { FinancialStatementModal } from '../financial-statement/FinancialStatementModal';
import { LifeEventModal } from '../life-event-modal/LifeEventModal';
import { TradeDialog } from '../trade-dialog/TradeDialog';

export function GameModals() {
  const isStatementOpen = useGameStore((state) => state.isStatementOpen);
  return (
    <>
      <TradeDialog />
      {isStatementOpen && <FinancialStatementModal />}
      <LifeEventModal />
    </>
  );
}
