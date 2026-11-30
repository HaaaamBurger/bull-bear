import { AnimatedValue } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatPercent, formatSignedMoney, toneOf } from '@/shared/format';
import { useActiveGame, useFinancialSummary } from '@/store/hooks';
import { ClockControls } from './ClockControls';
import { GoalMeter } from './GoalMeter';
import { GameDate } from './GameDate';
import styles from './Hud.module.css';
import { HudIndex } from './HudIndex';
import { HudMenu } from './HudMenu';
import { HudStat } from './HudStat';
import { MarketMoodBadge } from './MarketMoodBadge';

export function Hud() {
  const { player, economy } = useActiveGame();
  const { cashFlow } = useFinancialSummary();

  return (
    <header className={styles.hud}>
      <div className={styles.group}>
        <h1 className={styles.logo}>{t().APP_TITLE}</h1>
        <GameDate />
        <ClockControls />
      </div>
      <div className={`${styles.group} ${styles.finances}`}>
        <HudStat
          label={t().HUD_TEXTS.cash}
          value={<AnimatedValue value={player.cash} format={formatMoney} formatDelta={formatSignedMoney} />}
          tone={toneOf(Math.min(0, player.cash))}
        />
        <HudStat label={t().HUD_TEXTS.cashFlow} value={formatSignedMoney(cashFlow)} tone={toneOf(cashFlow)} />
        <HudStat
          label={t().HUD_TEXTS.inflation}
          value={`${formatPercent(economy.inflationRate)}${t().HUD_TEXTS.perYear}`}
          tone="down"
          hint={t().HUD_TEXTS.inflationHint}
        />
        <GoalMeter />
      </div>
      <div className={styles.group}>
        <HudIndex />
        <MarketMoodBadge />
        <HudMenu />
      </div>
    </header>
  );
}
