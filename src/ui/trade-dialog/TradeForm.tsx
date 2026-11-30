import type { FormEvent } from 'react';
import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { playSound } from '@/shared/lib/sound';
import { useGameStore, type TradeMode } from '@/store/game.store';
import type { TradableInstrument } from '../shared/instruments';
import { QuantityInput } from './QuantityInput';
import styles from './TradeDialog.module.css';
import { TradeImpactView } from './TradeImpactView';
import { TradeSummary } from './TradeSummary';
import { useTradeForm } from './useTradeForm';

type TradeFormProps = {
  mode: TradeMode;
  instrument: TradableInstrument;
};

export function TradeForm({ mode, instrument }: TradeFormProps) {
  const form = useTradeForm(mode, instrument);
  const executeTrade = useGameStore((state) => state.executeTrade);
  const closeTradeDialog = useGameStore((state) => state.closeTradeDialog);
  const lastError = useGameStore((state) => state.lastError);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.isValid) return playSound('error');
    executeTrade(form.quantity);
    const isSuccessful = useGameStore.getState().lastError === null;
    playSound(isSuccessful ? (mode === 'BUY' ? 'buy' : 'sell') : 'error');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <QuantityInput
        quantity={form.quantity}
        maxQuantity={form.maxQuantity}
        onChange={form.setQuantity}
        onFraction={form.setFraction}
      />
      <TradeImpactView impact={form.impact} />
      <TradeSummary pricePerShare={instrument.price} form={form} />
      {lastError && <p className={styles.error}>{t().ERROR_TEXTS[lastError]}</p>}
      <div className={styles.actions}>
        <Button variant="ghost" onClick={closeTradeDialog}>
          {t().TRADE_TEXTS.cancel}
        </Button>
        <Button type="submit" sound={null} variant={mode === 'BUY' ? 'buy' : 'sell'} disabled={!form.isValid}>
          {mode === 'BUY' ? t().TRADE_TEXTS.confirmBuy : t().TRADE_TEXTS.confirmSell}
        </Button>
      </div>
    </form>
  );
}
