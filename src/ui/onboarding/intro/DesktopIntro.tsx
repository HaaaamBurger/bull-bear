import { useCallback, useState } from 'react';
import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useOnboardingStore } from '../onboarding.store';
import { BootScreen } from './BootScreen';
import { DesktopIcon } from './DesktopIcon';
import { MAIL_GLYPH, TERMINAL_GLYPH, type IntroPhase } from './intro.constants';
import styles from './Intro.module.css';
import { MailWindow } from './MailWindow';

const UNREAD_BADGE = '1';

export function DesktopIntro() {
  const finishIntro = useOnboardingStore((state) => state.finishIntro);
  const [phase, setPhase] = useState<IntroPhase>('BOOT');
  const [isMailRead, setMailRead] = useState(false);
  const showDesktop = useCallback(() => setPhase('DESKTOP'), []);
  const texts = t().INTRO_TEXTS;

  const openMail = () => {
    setMailRead(true);
    setPhase('MAIL');
  };

  return (
    <section className={styles.screen}>
      <Button variant="ghost" size="small" className={styles.skip} onClick={finishIntro}>
        {texts.skip}
      </Button>
      {phase === 'BOOT' ? (
        <BootScreen onBooted={showDesktop} />
      ) : (
        <div className={styles.desktop}>
          <div className={styles.icons}>
            <DesktopIcon
              glyph={MAIL_GLYPH}
              label={texts.mailIcon}
              badge={isMailRead ? undefined : UNREAD_BADGE}
              title={isMailRead ? undefined : texts.newMail}
              onOpen={openMail}
            />
            <DesktopIcon
              glyph={TERMINAL_GLYPH}
              label={texts.terminalIcon}
              isDisabled={!isMailRead}
              title={isMailRead ? undefined : texts.terminalLocked}
              onOpen={finishIntro}
            />
          </div>
          {phase === 'MAIL' && <MailWindow onOpenTerminal={finishIntro} />}
        </div>
      )}
    </section>
  );
}
