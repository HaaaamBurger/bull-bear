import { cardRequiresCompany, type ActionCard } from '@/game';
import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import styles from './Cards.module.css';
import type { CardTarget } from './useCardTarget';

type ActionCardViewProps = {
  card: ActionCard;
  target: CardTarget;
  onPlay: (cardId: string) => void;
};

function playLabel(needsTarget: boolean, target: CardTarget): string {
  if (!needsTarget) return t().CARD_TEXTS.play;
  return target ? t().CARD_TEXTS.playOn(target.ticker) : t().CARD_TEXTS.pickCompany;
}

export function ActionCardView({ card, target, onPlay }: ActionCardViewProps) {
  const info = t().CARD_INFO[card.type];
  const needsTarget = cardRequiresCompany(card.type);
  return (
    <li className={`${styles.card} ${styles[card.type]}`}>
      <div className={styles.cardHeader}>
        <span className={styles.icon} aria-hidden="true">
          {info.icon}
        </span>
        <span className={styles.name}>{info.name}</span>
      </div>
      <p className={styles.description}>{info.description}</p>
      <Button size="small" sound={null} disabled={needsTarget && !target} onClick={() => onPlay(card.id)}>
        {playLabel(needsTarget, target)}
      </Button>
    </li>
  );
}
