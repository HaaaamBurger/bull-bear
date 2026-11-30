import { professionName } from '../shared/catalogTexts';
import styles from './RoleReveal.module.css';

type ShufflingRoleProps = {
  professionId: string;
};

export function ShufflingRole({ professionId }: ShufflingRoleProps) {
  return (
    <div className={`${styles.card} ${styles.shuffling}`} aria-hidden="true">
      <span key={professionId} className={styles.slotName}>
        {professionName(professionId)}
      </span>
    </div>
  );
}
