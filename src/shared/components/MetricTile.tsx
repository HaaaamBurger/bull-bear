import type { ReactNode } from 'react';
import type { ValueTone } from '@/shared/format';
import styles from './MetricTile.module.css';

type MetricTileProps = {
  label: string;
  hint: string;
  value: ReactNode;
  caption?: ReactNode;
  tone?: ValueTone;
};

export function MetricTile({ label, hint, value, caption, tone }: MetricTileProps) {
  return (
    <div className={styles.tile} title={hint}>
      <span className={styles.tileLabel}>
        {label} <span className={styles.hintMark}>?</span>
      </span>
      <span className={`${styles.tileValue} ${tone ?? ''}`}>{value}</span>
      {caption && <span className={styles.tileCaption}>{caption}</span>}
    </div>
  );
}

type MetricGridProps = { children: ReactNode };

export function MetricGrid({ children }: MetricGridProps) {
  return <div className={styles.tiles}>{children}</div>;
}
