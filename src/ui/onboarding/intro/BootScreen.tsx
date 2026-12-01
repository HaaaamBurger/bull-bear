import { t } from '@/shared/i18n';
import styles from './Intro.module.css';
import { useBootSequence } from './useBootSequence';

type BootScreenProps = { onBooted: () => void };

export function BootScreen({ onBooted }: BootScreenProps) {
  const lines = t().INTRO_TEXTS.booting;
  const visibleLines = useBootSequence(lines.length, onBooted);
  return (
    <div className={styles.boot} aria-live="polite">
      {lines.slice(0, visibleLines).map((line) => (
        <p key={line} className={styles.bootLine}>
          {line}
        </p>
      ))}
      <span className={styles.cursor} aria-hidden="true" />
    </div>
  );
}
