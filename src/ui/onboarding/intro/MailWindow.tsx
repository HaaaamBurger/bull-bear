import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import styles from './Intro.module.css';
import { MAIL_GLYPH } from './intro.constants';

type MailWindowProps = { onOpenTerminal: () => void };

export function MailWindow({ onOpenTerminal }: MailWindowProps) {
  const texts = t().INTRO_TEXTS;
  return (
    <article className={styles.window} aria-label={texts.mailSubject}>
      <header className={styles.windowBar}>
        <span aria-hidden="true">{MAIL_GLYPH}</span> {texts.mailIcon}
      </header>
      <div className={styles.mail}>
        <p className={styles.mailMeta}>{texts.mailFrom}</p>
        <p className={styles.mailMeta}>{texts.mailSubject}</p>
        {texts.mailBody.map((paragraph) => (
          <p key={paragraph} className={styles.mailParagraph}>
            {paragraph}
          </p>
        ))}
        <Button onClick={onOpenTerminal}>{texts.openTerminal}</Button>
      </div>
    </article>
  );
}
