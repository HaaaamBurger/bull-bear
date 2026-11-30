import { Modal } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useGameStore } from '@/store/game.store';
import { useInstrument } from '../shared/instruments';
import { TradeForm } from './TradeForm';

export function TradeDialog() {
  const tradeDialog = useGameStore((state) => state.tradeDialog);
  const closeTradeDialog = useGameStore((state) => state.closeTradeDialog);
  const instrument = useInstrument(tradeDialog?.companyId ?? null);

  if (!tradeDialog || !instrument) return null;

  const modeTitle = tradeDialog.mode === 'BUY' ? t().TRADE_TEXTS.buyTitle : t().TRADE_TEXTS.sellTitle;
  return (
    <Modal title={`${modeTitle}: ${instrument.ticker}`} onClose={closeTradeDialog}>
      <TradeForm
        key={`${tradeDialog.mode}-${instrument.id}`}
        mode={tradeDialog.mode}
        instrument={instrument}
      />
    </Modal>
  );
}
