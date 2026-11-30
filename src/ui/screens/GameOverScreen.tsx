import { useEffect } from 'react';
import { Button } from '@/shared/components';
import { playSound } from '@/shared/lib/sound';
import { t } from '@/shared/i18n';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import { NewAchievements, useRecordFinishedRun } from '../achievements';
import { Confetti } from './Confetti';
import { DailyResultLine } from './DailyResultLine';
import { GameOverStatsPanel } from './GameOverStatsPanel';
import styles from './Screens.module.css';
import { useGameOverStats } from './useGameOverStats';

export function GameOverScreen() {
  const { status } = useActiveGame();
  const stats = useGameOverStats();
  const newAchievements = useRecordFinishedRun(stats.run);
  const restartGame = useGameStore((state) => state.restartGame);
  const isWon = status === 'WON';

  useEffect(() => playSound(isWon ? 'victory' : 'defeat'), [isWon]);

  return (
    <main className={styles.screen}>
      {isWon && <Confetti />}
      <h1 className={styles.title}>{isWon ? t().GAME_OVER_TEXTS.wonTitle : t().GAME_OVER_TEXTS.lostTitle}</h1>
      <p className={styles.subtitle}>
        {isWon ? t().GAME_OVER_TEXTS.wonSubtitle : t().GAME_OVER_TEXTS.lostSubtitle}
      </p>
      <DailyResultLine />
      <GameOverStatsPanel stats={stats} />
      <NewAchievements ids={newAchievements} />
      <Button onClick={restartGame}>{t().GAME_OVER_TEXTS.newGame}</Button>
    </main>
  );
}
