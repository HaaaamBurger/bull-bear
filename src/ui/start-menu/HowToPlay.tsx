import { t } from '@/shared/i18n';
import styles from './StartMenu.module.css';

export function HowToPlay() {
  return (
    <ol className={styles.rules}>
      {t().START_TEXTS.howToPlay.map((rule) => (
        <li key={rule}>{rule}</li>
      ))}
    </ol>
  );
}
