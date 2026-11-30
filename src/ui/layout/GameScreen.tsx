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

export function GameScreen() {
  useGameClock();
  useGameSounds();
  usePhaseAmbient();
  useGameHotkeys();

  return (
    <div className={styles.screen}>
      <div className={styles.hud}>
        <TickerTape />
        <Hud />
        <GoalBanner />
        <TipBar />
      </div>
      <CompanyList className={styles.companies} />
      <CompanyPanel className={styles.company} />
      <CardHandPanel className={styles.cards} />
      <NewsFeed className={styles.news} />
      <PortfolioPanel className={styles.portfolio} />
      <GameModals />
      <ToastStack />
    </div>
  );
}
