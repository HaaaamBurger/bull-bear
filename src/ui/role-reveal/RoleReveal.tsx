import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useCatalog } from '@/store/hooks';
import { AutoStartBar } from './AutoStartBar';
import { RoleCard } from './RoleCard';
import styles from './RoleReveal.module.css';
import { ShufflingRole } from './ShufflingRole';
import { useRoleShuffle } from './useRoleShuffle';

type RoleRevealProps = {
  professionId: string;
  caption: string;
  onStart: () => void;
  onBack: () => void;
};

export function RoleReveal({ professionId, caption, onStart, onBack }: RoleRevealProps) {
  const { professions } = useCatalog();
  const { isRevealed, shownProfessionId } = useRoleShuffle(professions, professionId);
  const profession = professions.find((candidate) => candidate.id === professionId);
  const texts = t().START_TEXTS;

  return (
    <section className={styles.reveal} aria-live="polite">
      <p className={styles.caption}>{isRevealed ? caption : texts.drawingRole}</p>
      {isRevealed && profession ? (
        <RoleCard profession={profession} />
      ) : (
        <ShufflingRole professionId={shownProfessionId} />
      )}
      {isRevealed && <AutoStartBar onComplete={onStart} />}
      <div className={styles.actions}>
        <Button variant="ghost" onClick={onBack}>
          {texts.back}
        </Button>
        <Button onClick={onStart} disabled={!isRevealed}>
          {texts.startNow}
        </Button>
      </div>
    </section>
  );
}
