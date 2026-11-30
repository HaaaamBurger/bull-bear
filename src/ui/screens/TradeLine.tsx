import { StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatSignedMoney, toneOf } from '@/shared/format';
import type { TradeHighlight } from './useGameOverStats';

type TradeLineProps = {
  label: string;
  trade: TradeHighlight | null;
};

export function TradeLine({ label, trade }: TradeLineProps) {
  if (!trade) return <StatLine label={label} value={t().GAME_OVER_TEXTS.noTrades} />;
  return (
    <StatLine
      label={label}
      value={`${trade.ticker} ${formatSignedMoney(trade.profit)}`}
      tone={toneOf(trade.profit)}
    />
  );
}
