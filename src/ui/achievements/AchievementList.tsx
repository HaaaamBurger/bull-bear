import { ACHIEVEMENT_IDS } from '@/game';
import { AchievementBadge } from './AchievementBadge';
import styles from './Achievements.module.css';
import { useAchievementProgress } from './useAchievementProgress';

export function AchievementList() {
  const { unlocked } = useAchievementProgress();
  return (
    <ul className={styles.grid}>
      {ACHIEVEMENT_IDS.map((id) => (
        <AchievementBadge key={id} id={id} isUnlocked={unlocked.includes(id)} />
      ))}
    </ul>
  );
}
