import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { GAME_SPEEDS } from '@/shared/constants/clock';
import { useGameStore } from '@/store/game.store';
import styles from './Hud.module.css';
import { useTutorial } from '../onboarding/useTutorial';

export function ClockControls() {
  const isPaused = useGameStore((state) => state.isPaused);
  const speed = useGameStore((state) => state.speed);
  const togglePause = useGameStore((state) => state.togglePause);
  const setSpeed = useGameStore((state) => state.setSpeed);
  const { gateClass } = useTutorial();

  return (
    <div
      className={`${styles.controls} ${gateClass('time')}`}
      role="group"
      aria-label={t().CLOCK_TEXTS.speedLabel}
    >
      <Button
        size="small"
        className={isPaused ? styles.pulse : ''}
        variant={isPaused ? 'primary' : 'ghost'}
        sound="toggle"
        onClick={togglePause}
        aria-label={isPaused ? t().CLOCK_TEXTS.playLabel : t().CLOCK_TEXTS.pauseLabel}
        title={isPaused ? t().CLOCK_TEXTS.playLabel : t().CLOCK_TEXTS.pauseLabel}
      >
        {isPaused ? t().CLOCK_TEXTS.play : t().CLOCK_TEXTS.pause}
      </Button>
      {GAME_SPEEDS.map((option) => (
        <Button
          key={option}
          size="small"
          variant={!isPaused && option === speed ? 'primary' : 'ghost'}
          sound="toggle"
          aria-pressed={option === speed}
          onClick={() => setSpeed(option)}
        >
          {option}
          {t().CLOCK_TEXTS.speedSuffix}
        </Button>
      ))}
    </div>
  );
}
