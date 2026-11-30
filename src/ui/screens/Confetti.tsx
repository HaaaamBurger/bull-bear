import type { CSSProperties } from 'react';
import styles from './Confetti.module.css';

const PIECE_COUNT = 48;
const COLORS = ['var(--color-accent)', 'var(--color-up)', 'var(--color-info)', 'var(--color-down)'];
const SPREAD_PERCENT = 100;
const GOLDEN_RATIO = 0.618;
const DELAY_STEP_S = 0.07;
const DURATION_BASE_S = 2.4;
const DURATION_VARIATION = 4;
const DURATION_STEP_S = 0.35;

function pieceStyle(index: number): CSSProperties {
  return {
    left: `${((index * GOLDEN_RATIO) % 1) * SPREAD_PERCENT}%`,
    background: COLORS[index % COLORS.length],
    animationDelay: `${index * DELAY_STEP_S}s`,
    animationDuration: `${DURATION_BASE_S + (index % DURATION_VARIATION) * DURATION_STEP_S}s`,
  };
}

export function Confetti() {
  return (
    <div className={styles.confetti} aria-hidden="true">
      {Array.from({ length: PIECE_COUNT }, (_, index) => (
        <span key={index} className={styles.piece} style={pieceStyle(index)} />
      ))}
    </div>
  );
}
