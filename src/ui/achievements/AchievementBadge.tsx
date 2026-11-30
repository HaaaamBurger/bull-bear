import type { AchievementId } from '@/game';
import { t } from '@/shared/i18n';
import { ACHIEVEMENT_LOOKS } from './achievements.constants';
import { AchievementMedal } from './AchievementMedal';
import styles from './Achievements.module.css';

type AchievementBadgeProps = {
  id: AchievementId;
  isUnlocked: boolean;
  isFresh?: boolean;
};

export function AchievementBadge({ id, isUnlocked, isFresh = false }: AchievementBadgeProps) {
  const { name, description } = t().ACHIEVEMENT_TEXTS.items[id];
  const stateClass = isUnlocked ? styles.unlocked : styles.locked;
  return (
    <li className={`${styles.badge} ${stateClass} ${isFresh ? styles.fresh : ''}`}>
      <AchievementMedal look={ACHIEVEMENT_LOOKS[id]} isUnlocked={isUnlocked} />
      <span className={styles.name}>{name}</span>
      <span className={styles.description}>{description}</span>
    </li>
  );
}
