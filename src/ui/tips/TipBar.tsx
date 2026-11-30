import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import styles from './TipBar.module.css';
import { useContextTip } from './useContextTip';

export function TipBar() {
  const { tip, dismiss } = useContextTip();
  if (!tip) return null;
  return (
    <div className={styles.bar} role="status" key={tip.id}>
      <span className={styles.label}>{t().TIP_TEXTS.label}</span>
      <span className={styles.text}>{tip.text}</span>
      <Button variant="ghost" size="small" onClick={() => dismiss(tip.id)} aria-label={t().TIP_TEXTS.dismiss}>
        ✕
      </Button>
    </div>
  );
}
