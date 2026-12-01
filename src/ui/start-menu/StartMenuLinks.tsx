import { useState } from 'react';
import { Button, Modal } from '@/shared/components';
import { t } from '@/shared/i18n';
import { AchievementList, useAchievementProgress } from '../achievements';
import { useOnboardingStore } from '../onboarding/onboarding.store';
import { HowToPlay } from './HowToPlay';
import { START_MENU_DIALOGS, type StartMenuDialog } from './startMenu.constants';
import styles from './StartMenu.module.css';

export function StartMenuLinks() {
  const [openDialog, setOpenDialog] = useState<StartMenuDialog | null>(null);
  const { unlockedCount, totalCount } = useAchievementProgress();
  const achievementsTitle = `${t().ACHIEVEMENT_TEXTS.title} ${unlockedCount}/${totalCount}`;
  const closeDialog = () => setOpenDialog(null);
  const replayIntro = useOnboardingStore((state) => state.replayIntro);
  const replayTutorial = useOnboardingStore((state) => state.replayTutorial);
  const replayOnboarding = () => {
    replayTutorial();
    replayIntro();
  };

  return (
    <nav className={styles.links}>
      <Button variant="ghost" size="small" onClick={() => setOpenDialog(START_MENU_DIALOGS.howToPlay)}>
        {t().START_TEXTS.howToPlayTitle}
      </Button>
      <Button variant="ghost" size="small" onClick={() => setOpenDialog(START_MENU_DIALOGS.achievements)}>
        {achievementsTitle}
      </Button>
      <Button variant="ghost" size="small" onClick={replayOnboarding}>
        {t().START_TEXTS.replayOnboarding}
      </Button>
      {openDialog === START_MENU_DIALOGS.howToPlay && (
        <Modal title={t().START_TEXTS.howToPlayTitle} onClose={closeDialog}>
          <HowToPlay />
        </Modal>
      )}
      {openDialog === START_MENU_DIALOGS.achievements && (
        <Modal title={achievementsTitle} onClose={closeDialog} isWide>
          <AchievementList />
        </Modal>
      )}
    </nav>
  );
}
