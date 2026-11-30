import { StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatPrice, formatSignedPercent, toneOf } from '@/shared/format';
import type { TradeForm } from './useTradeForm';

const VISIBLE_PRICE_IMPACT = 0.001;

type TradeSummaryProps = {
  pricePerShare: number;
  form: TradeForm;
};

function PriceImpactLines({ form, pricePerShare }: TradeSummaryProps) {
  if (form.priceImpact < VISIBLE_PRICE_IMPACT) return null;
  const move = form.priceAfter / pricePerShare - 1;
  return (
    <>
      <StatLine label={t().TRADE_TEXTS.averagePrice} value={formatPrice(form.averagePrice)} />
      <StatLine
        label={t().TRADE_TEXTS.priceMove}
        value={`${formatPrice(form.priceAfter)} (${formatSignedPercent(move)})`}
        tone={toneOf(move)}
      />
    </>
  );
}

export function TradeSummary({ pricePerShare, form }: TradeSummaryProps) {
  return (
    <div>
      <StatLine label={t().TRADE_TEXTS.price} value={formatPrice(pricePerShare)} />
      <PriceImpactLines form={form} pricePerShare={pricePerShare} />
      <StatLine label={t().TRADE_TEXTS.gross} value={formatPrice(form.grossAmount)} />
      <StatLine label={t().TRADE_TEXTS.commission} value={formatPrice(form.commission)} />
      {form.tax > 0 && (
        <StatLine label={t().TRADE_TEXTS.capitalGainsTax} value={formatPrice(form.tax)} tone="down" />
      )}
      <StatLine label={t().TRADE_TEXTS.total} value={formatPrice(form.total)} isTotal />
      <StatLine
        label={t().TRADE_TEXTS.cashAfter}
        value={formatPrice(form.cashAfter)}
        tone={toneOf(Math.min(0, form.cashAfter))}
      />
    </div>
  );
}
