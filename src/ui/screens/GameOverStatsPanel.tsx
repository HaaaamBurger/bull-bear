import { StatLine } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatSignedPercent, toneOf } from '@/shared/format';
import styles from './Screens.module.css';
import { TradeLine } from './TradeLine';
import type { GameOverStats } from './useGameOverStats';

type GameOverStatsPanelProps = {
  stats: GameOverStats;
};

export function GameOverStatsPanel({ stats }: GameOverStatsPanelProps) {
  const texts = t().GAME_OVER_TEXTS;
  const { run } = stats;
  return (
    <div className={styles.stats}>
      <StatLine label={texts.score} value={run.score} isTotal />
      <StatLine label={texts.monthsPlayed} value={run.monthsPlayed} />
      <StatLine label={texts.netWorth} value={formatMoney(run.netWorth)} tone={toneOf(run.netWorth)} />
      <StatLine label={texts.passiveIncome} value={formatMoney(stats.passiveIncome)} tone="up" />
      <StatLine
        label={texts.maxDrawdown}
        value={formatMoney(-run.maxDrawdown)}
        tone={toneOf(-run.maxDrawdown)}
      />
      <StatLine
        label={texts.indexReturn}
        value={formatSignedPercent(run.indexReturn)}
        tone={toneOf(run.indexReturn)}
      />
      <TradeLine label={texts.bestTrade} trade={stats.bestTrade} />
      <TradeLine label={texts.worstTrade} trade={stats.worstTrade} />
    </div>
  );
}
