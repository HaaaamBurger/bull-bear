import { Button } from '@/shared/components';
import { LOCALE_LABELS, LOCALES, useLocale, useSetLocale } from '@/shared/i18n';
import styles from './LanguageSwitch.module.css';

export function LanguageSwitch() {
  const locale = useLocale();
  const setLocale = useSetLocale();
  return (
    <div className={styles.switch} role="group">
      {LOCALES.map((option) => (
        <Button
          key={option}
          size="small"
          sound="toggle"
          variant={option === locale ? 'primary' : 'ghost'}
          aria-pressed={option === locale}
          onClick={() => setLocale(option)}
        >
          {LOCALE_LABELS[option]}
        </Button>
      ))}
    </div>
  );
}
