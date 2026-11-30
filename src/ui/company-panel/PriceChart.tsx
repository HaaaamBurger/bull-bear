import { useRef } from 'react';
import styles from './CompanyPanel.module.css';
import { usePriceChart, type PriceChartData } from './usePriceChart';

type PriceChartProps = { data: PriceChartData };

export function PriceChart({ data }: PriceChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  usePriceChart(containerRef, data);
  return <div ref={containerRef} className={styles.chart} />;
}
