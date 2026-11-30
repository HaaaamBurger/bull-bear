import { LOCKED_GLYPH, TIER_CHEVRONS, type AchievementLook } from './achievements.constants';
import styles from './Achievements.module.css';

const HEXAGON_POINTS = '24,2 44,13 44,37 24,48 4,37 4,13';
const INNER_HEXAGON_POINTS = '24,7 40,16 40,34 24,43 8,34 8,16';
const CHEVRON_TOP = 50;
const CHEVRON_STEP = 5;

type AchievementMedalProps = {
  look: AchievementLook;
  isUnlocked: boolean;
};

function chevronPath(index: number): string {
  const top = CHEVRON_TOP + index * CHEVRON_STEP;
  return `M14 ${top} L24 ${top + 4} L34 ${top}`;
}

export function AchievementMedal({ look, isUnlocked }: AchievementMedalProps) {
  const tierClass = isUnlocked ? styles[look.tier] : styles.lockedMedal;
  const chevrons = Array.from({ length: TIER_CHEVRONS[look.tier] }, (_, index) => index);
  return (
    <svg className={`${styles.medal} ${tierClass}`} viewBox="0 0 48 66" aria-hidden="true">
      {chevrons.map((index) => (
        <path key={index} className={styles.chevron} d={chevronPath(index)} />
      ))}
      <polygon className={styles.medalBody} points={HEXAGON_POINTS} />
      <polygon className={styles.medalInner} points={INNER_HEXAGON_POINTS} />
      <text className={styles.glyph} x="24" y="26" textAnchor="middle" dominantBaseline="central">
        {isUnlocked ? look.glyph : LOCKED_GLYPH}
      </text>
    </svg>
  );
}
