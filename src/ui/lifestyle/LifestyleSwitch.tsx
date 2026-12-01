import { LIFESTYLES } from '@/game';
import { t } from '@/shared/i18n';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import { useTutorial } from '../onboarding/useTutorial';
import styles from './LifestyleSwitch.module.css';

export function LifestyleSwitch() {
  const { player } = useActiveGame();
  const setLifestyle = useGameStore((state) => state.setLifestyle);
  const { gateClass } = useTutorial();
  const texts = t().HUD_TEXTS;

  return (
    <div className={`${styles.lifestyle} ${gateClass('lifestyle')}`} title={texts.lifestyleHint}>
      <span className={styles.label}>{texts.lifestyle}</span>
      <div className={styles.options} role="radiogroup" aria-label={texts.lifestyle}>
        {LIFESTYLES.map((lifestyle) => (
          <button
            key={lifestyle}
            type="button"
            role="radio"
            aria-checked={player.lifestyle === lifestyle}
            className={`${styles.option} ${player.lifestyle === lifestyle ? styles.active : ''}`}
            onClick={() => setLifestyle(lifestyle)}
          >
            {texts.lifestyleLabels[lifestyle]}
          </button>
        ))}
      </div>
    </div>
  );
}
