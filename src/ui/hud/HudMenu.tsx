import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useGameStore } from '@/store/game.store';
import styles from './Hud.module.css';
import { SoundToggle } from './SoundToggle';
import { LanguageSwitch } from '../shared/LanguageSwitch';

export function HudMenu() {
  const setStatementOpen = useGameStore((state) => state.setStatementOpen);
  const restartGame = useGameStore((state) => state.restartGame);

  const handleRestart = () => {
    if (window.confirm(t().COMMON_TEXTS.restartConfirm)) restartGame();
  };

  return (
    <div className={styles.menu}>
      <LanguageSwitch />
      <SoundToggle />
      <Button variant="ghost" size="small" onClick={() => setStatementOpen(true)}>
        {t().HUD_TEXTS.finances}
      </Button>
      <Button variant="ghost" size="small" onClick={handleRestart} title={t().COMMON_TEXTS.restart}>
        {t().COMMON_TEXTS.restartIcon}
      </Button>
    </div>
  );
}
