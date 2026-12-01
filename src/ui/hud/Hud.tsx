import { AnimatedValue } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatPercent, formatRate, formatSignedMoney, toneOf } from '@/shared/format';
import { useActiveGame, useFinancialSummary } from '@/store/hooks';
import { LifestyleSwitch } from '../lifestyle/LifestyleSwitch';
import { ClockControls } from './ClockControls';
import { GameDate } from './GameDate';
import styles from './Hud.module.css';
import { HudIndex } from './HudIndex';
import { HudMenu } from './HudMenu';
import { HudStat } from './HudStat';
import { MarketMoodBadge } from './MarketMoodBadge';

export function Hud() {
  const { player, economy, market } = useActiveGame();
  const { cashFlow } = useFinancialSummary();
  const texts = t().HUD_TEXTS;

  return (
    <header className={styles.hud}>
      <div className={styles.topRow}>
        <h1 className={styles.logo}>{t().APP_TITLE}</h1>
        <GameDate />
        <ClockControls />
        <HudMenu />
      </div>
      <div className={styles.stats}>
        <HudStat
          label={texts.cash}
          value={<AnimatedValue value={player.cash} format={formatMoney} formatDelta={formatSignedMoney} />}
          tone={toneOf(Math.min(0, player.cash))}
        />
        <HudStat label={texts.cashFlow} value={formatSignedMoney(cashFlow)} tone={toneOf(cashFlow)} />
        <HudStat
          label={texts.inflation}
          value={`${formatPercent(economy.inflationRate)}${texts.perYear}`}
          tone="down"
          hint={texts.inflationHint}
        />
        <HudStat
          label={texts.interestRate}
          value={`${formatRate(market.interestRate)}${texts.perYear}`}
          hint={texts.interestRateHint}
        />
        <LifestyleSwitch />
        <HudIndex />
        <MarketMoodBadge />
      </div>
    </header>
  );
}
