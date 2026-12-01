import { useMemo } from 'react';
import styles from './Sparkline.module.css';

const VIEW_WIDTH = 60;
const VIEW_HEIGHT = 20;
const STROKE_PADDING = 1;

type SparklineProps = {
  values: number[];
  isRising: boolean;
  className?: string;
};

function buildPoints(values: number[]): string {
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const step = VIEW_WIDTH / Math.max(1, values.length - 1);
  const usableHeight = VIEW_HEIGHT - STROKE_PADDING * 2;
  return values
    .map((value, index) => {
      const y = STROKE_PADDING + usableHeight - ((value - min) / range) * usableHeight;
      return `${(index * step).toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function Sparkline({ values, isRising, className = '' }: SparklineProps) {
  const points = useMemo(() => buildPoints(values), [values]);
  return (
    <svg
      className={`${styles.sparkline} ${isRising ? styles.rising : styles.falling} ${className}`}
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline points={points} fill="none" />
    </svg>
  );
}
