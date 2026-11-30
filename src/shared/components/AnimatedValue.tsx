import { useAnimatedNumber } from '@/shared/hooks/useAnimatedNumber';
import { useValueDeltas } from '@/shared/hooks/useValueDeltas';
import { toneOf } from '@/shared/format';
import styles from './AnimatedValue.module.css';

type AnimatedValueProps = {
  value: number;
  format: (value: number) => string;
  formatDelta?: (delta: number) => string;
  minimumDelta?: number;
};

const DEFAULT_MINIMUM_DELTA = 1;

export function AnimatedValue({
  value,
  format,
  formatDelta,
  minimumDelta = DEFAULT_MINIMUM_DELTA,
}: AnimatedValueProps) {
  const display = useAnimatedNumber(value);
  const deltas = useValueDeltas(value, minimumDelta);

  return (
    <span className={styles.wrapper}>
      {format(display)}
      {formatDelta &&
        deltas.map((delta) => (
          <span key={delta.id} className={`${styles.delta} ${toneOf(delta.amount)}`} aria-hidden="true">
            {formatDelta(delta.amount)}
          </span>
        ))}
    </span>
  );
}
