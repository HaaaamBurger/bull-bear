import type { AchievementId } from '@/game';
import { t } from '@/shared/i18n';
import { AchievementBadge } from './AchievementBadge';
import styles from './Achievements.module.css';

type NewAchievementsProps = {
  ids: AchievementId[];
};

export function NewAchievements({ ids }: NewAchievementsProps) {
  if (ids.length === 0) return null;
  return (
    <section className={styles.section} aria-labelledby="new-achievements-title">
      <h2 id="new-achievements-title" className={styles.title}>
        {t().ACHIEVEMENT_TEXTS.newlyUnlocked}
      </h2>
      <ul className={styles.grid}>
        {ids.map((id) => (
          <AchievementBadge key={id} id={id} isUnlocked isFresh />
        ))}
      </ul>
    </section>
  );
}
