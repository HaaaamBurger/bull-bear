import type { ReactNode } from 'react';
import type { ValueTone } from '@/shared/format';
import styles from './Hud.module.css';

type HudStatProps = {
  label: string;
  value: ReactNode;
  tone?: ValueTone;
  hint?: string;
};

export function HudStat({ label, value, tone, hint }: HudStatProps) {
  return (
    <div className={styles.stat} title={hint}>
      <span className={styles.label}>{label}</span>
      <span className={`${styles.value} ${tone ?? ''}`}>{value}</span>
    </div>
  );
}
