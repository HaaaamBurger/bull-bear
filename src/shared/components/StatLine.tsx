import type { ReactNode } from 'react';
import type { ValueTone } from '@/shared/format';
import styles from './StatLine.module.css';

type StatLineProps = {
  label: string;
  value: ReactNode;
  tone?: ValueTone;
  isTotal?: boolean;
};

export function StatLine({ label, value, tone, isTotal = false }: StatLineProps) {
  return (
    <div className={`${styles.line} ${isTotal ? styles.strong : ''}`}>
      <span className={styles.label}>{label}</span>
      <span className={`${styles.value} ${tone ?? ''}`}>{value}</span>
    </div>
  );
}
