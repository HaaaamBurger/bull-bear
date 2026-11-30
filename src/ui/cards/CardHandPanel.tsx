import { MAX_HAND_SIZE } from '@/game';
import { Panel } from '@/shared/components';
import { t } from '@/shared/i18n';
import { playSound } from '@/shared/lib/sound';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import { ActionCardView } from './ActionCardView';
import styles from './Cards.module.css';
import { useActiveEffects } from './useActiveEffects';
import { useCardTarget } from './useCardTarget';

type CardHandPanelProps = { className?: string };

export function CardHandPanel({ className }: CardHandPanelProps) {
  const { hand } = useActiveGame().player.cards;
  const target = useCardTarget();
  const effects = useActiveEffects();
  const playActionCard = useGameStore((state) => state.playActionCard);

  const handlePlay = (cardId: string) => playSound(playActionCard(cardId) ? 'cardPlay' : 'error');
  const counter = (
    <span className={styles.counter}>{t().CARD_TEXTS.handLimit(hand.length, MAX_HAND_SIZE)}</span>
  );

  return (
    <Panel
      title={t().PANEL_TITLES.cards}
      icon={t().PANEL_ICONS.cards}
      actions={counter}
      className={className}
    >
      {hand.length === 0 && <p className={styles.empty}>{t().CARD_TEXTS.empty}</p>}
      <ul className={styles.hand}>
        {hand.map((card) => (
          <ActionCardView key={card.id} card={card} target={target} onPlay={handlePlay} />
        ))}
      </ul>
      {effects.length > 0 && (
        <div className={styles.effects}>
          <span className={styles.effectsTitle}>{t().CARD_TEXTS.activeTitle}</span>
          {effects.map((effect) => (
            <span key={effect.id} className={styles.effect}>
              {effect.text}
            </span>
          ))}
        </div>
      )}
    </Panel>
  );
}
