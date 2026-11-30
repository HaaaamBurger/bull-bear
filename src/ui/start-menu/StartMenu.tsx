import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { DailyChallengeCard } from '../daily-challenge/DailyChallengeCard';
import styles from './StartMenu.module.css';
import { StartMenuLinks } from './StartMenuLinks';

type StartMenuProps = {
  onNewGame: () => void;
  onDailyChallenge: (dailyKey: string, professionId: string) => void;
};

export function StartMenu({ onNewGame, onDailyChallenge }: StartMenuProps) {
  return (
    <div className={styles.menu}>
      <h1 className={styles.title}>{t().APP_TITLE}</h1>
      <p className={styles.subtitle}>{t().START_TEXTS.subtitle}</p>
      <Button className={styles.playButton} onClick={onNewGame}>
        {t().START_TEXTS.newGame}
      </Button>
      <DailyChallengeCard onPlay={onDailyChallenge} />
      <StartMenuLinks />
    </div>
  );
}
