import { CardHandPanel } from '../cards/CardHandPanel';
import { CompanyList } from '../company-list/CompanyList';
import { CompanyPanel } from '../company-panel/CompanyPanel';
import { GoalBanner } from '../goal-banner/GoalBanner';
import { Hud } from '../hud/Hud';
import { NewsFeed } from '../news-feed/NewsFeed';
import { PortfolioPanel } from '../portfolio/PortfolioPanel';
import { ToastStack } from '../toasts/ToastStack';
import { GameModals } from './GameModals';
import styles from './GameScreen.module.css';
import { useGameClock } from './useGameClock';
import { useGameHotkeys } from './useGameHotkeys';
import { useGameSounds } from './useGameSounds';
import { usePhaseAmbient } from './usePhaseAmbient';
import { TickerTape } from '../ticker-tape/TickerTape';
import { TipBar } from '../tips/TipBar';
import { TutorialCoach } from '../onboarding/TutorialCoach';
import { useTutorial } from '../onboarding/useTutorial';
import { useTutorialWatcher } from '../onboarding/useTutorialWatcher';

export function GameScreen() {
  useGameClock();
  useGameSounds();
  usePhaseAmbient();
  useGameHotkeys();
  useTutorialWatcher();
  const { gateClass, isPanelLocked } = useTutorial();

  return (
    <div className={styles.screen}>
      <div className={styles.hud}>
        {!isPanelLocked('ticker') && <TickerTape />}
        <Hud />
        <GoalBanner className={gateClass('goal')} />
        {!isPanelLocked('tips') && <TipBar />}
      </div>
      <CompanyList className={`${styles.companies} ${gateClass('companies')}`} />
      <CompanyPanel className={`${styles.company} ${gateClass('company')}`} />
      <CardHandPanel className={`${styles.cards} ${gateClass('cards')}`} />
      <NewsFeed className={`${styles.news} ${gateClass('news')}`} />
      <PortfolioPanel className={`${styles.portfolio} ${gateClass('portfolio')}`} />
      <GameModals />
      <ToastStack />
      <TutorialCoach />
    </div>
  );
}
