import type { ReactNode } from 'react';
import styles from './Badge.module.css';

export type BadgeTone = 'up' | 'down' | 'flat' | 'accent' | 'info';

type BadgeProps = {
  tone: BadgeTone;
  children: ReactNode;
};

export function Badge({ tone, children }: BadgeProps) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>;
}
