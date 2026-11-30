import { t } from '@/shared/i18n';
import { RoleReveal } from '../role-reveal/RoleReveal';
import { LanguageSwitch } from '../shared/LanguageSwitch';
import { StartMenu } from '../start-menu/StartMenu';
import styles from './Screens.module.css';
import { useGameLaunch, type GameLaunch } from './useGameLaunch';

function launchCaption(launch: GameLaunch): string {
  if (!launch.dailyKey) return t().START_TEXTS.yourRole;
  return `${t().DAILY_TEXTS.title} · ${launch.dailyKey}`;
}

export function StartScreen() {
  const { launch, launchRandomGame, launchDailyChallenge, cancelLaunch, startLaunchedGame } = useGameLaunch();

  return (
    <main className={styles.screen}>
      <div className={styles.topBar}>
        <LanguageSwitch />
      </div>
      {launch ? (
        <RoleReveal
          professionId={launch.professionId}
          caption={launchCaption(launch)}
          onStart={startLaunchedGame}
          onBack={cancelLaunch}
        />
      ) : (
        <StartMenu onNewGame={launchRandomGame} onDailyChallenge={launchDailyChallenge} />
      )}
    </main>
  );
}
