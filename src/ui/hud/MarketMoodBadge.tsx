import { moodOf, type MarketMood, type MarketPhase } from '@/game';
import { Badge, type BadgeTone } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useActiveGame } from '@/store/hooks';
import styles from './Hud.module.css';

const MOOD_TONES: Record<MarketMood, BadgeTone> = { BULLISH: 'up', NEUTRAL: 'flat', BEARISH: 'down' };
const PHASE_TONES: Record<MarketPhase, BadgeTone> = {
  BOOM: 'up',
  STABLE: 'info',
  RECESSION: 'accent',
  CRASH: 'down',
};

export function MarketMoodBadge() {
  const { market, player } = useActiveGame();
  const forecast = player.cards.macroForecast;
  const mood = moodOf(market.sentiment);
  return (
    <div className={`${styles.stat} ${styles.wideStat}`}>
      <span className={styles.label}>{t().HUD_TEXTS.market}</span>
      <div className={`${styles.value} ${styles.market}`}>
        <Badge tone={PHASE_TONES[market.phase]}>{t().PHASE_LABELS[market.phase]}</Badge>
        <Badge tone={MOOD_TONES[mood]}>{t().MOOD_LABELS[mood]}</Badge>
        {forecast && (
          <Badge tone={PHASE_TONES[forecast.phase]}>
            {t().INTEL_TEXTS.forecast} {t().FORECAST_PHASE_PREFIX[forecast.phase]}{' '}
            {t().PHASE_LABELS[forecast.phase]}
          </Badge>
        )}
      </div>
    </div>
  );
}
