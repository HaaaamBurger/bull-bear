import type { ReactNode } from 'react';
import styles from './Panel.module.css';

type PanelProps = {
  title: string;
  icon?: string;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function Panel({ title, icon, actions, className = '', children }: PanelProps) {
  return (
    <section className={`${styles.panel} ${className}`}>
      <header className={styles.header}>
        <h2 className={styles.title}>
          {icon && (
            <span className={styles.icon} aria-hidden="true">
              {icon}
            </span>
          )}
          {title}
        </h2>
        {actions}
      </header>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
