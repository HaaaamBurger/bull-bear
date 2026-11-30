import { canAffordChoice, isOptionalEvent, type LifeEventType } from '@/game';
import { Badge, Button, Modal, type BadgeTone } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney } from '@/shared/format';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import { localizeLifeEvent } from '../shared/catalogTexts';
import styles from './LifeEventModal.module.css';

const TYPE_TONES: Record<LifeEventType, BadgeTone> = {
  EXPENSE: 'down',
  OPPORTUNITY: 'up',
  INCOME_CHANGE: 'accent',
};

const TYPE_ICONS: Record<LifeEventType, string> = {
  EXPENSE: '!',
  OPPORTUNITY: '★',
  INCOME_CHANGE: '$',
};

export function LifeEventModal() {
  const { pendingLifeEvent: event, player } = useActiveGame();
  const choose = useGameStore((state) => state.chooseLifeEventOption);
  if (!event) return null;

  const isOptional = isOptionalEvent(event.choices);
  const texts = localizeLifeEvent(event);
  return (
    <Modal title={texts.title}>
      <div className={`${styles.body} ${styles[event.type]}`}>
        <div className={styles.cardTop}>
          <span className={styles.icon} aria-hidden="true">
            {TYPE_ICONS[event.type]}
          </span>
          <Badge tone={TYPE_TONES[event.type]}>{t().LIFE_EVENT_TYPE_LABELS[event.type]}</Badge>
        </div>
        <p className={styles.description}>{texts.description}</p>
        <p className={styles.cash}>
          {t().STATEMENT_TEXTS.cash}: {formatMoney(player.cash)}
        </p>
        <div className={styles.choices}>
          {event.choices.map((choice) => (
            <Button
              key={choice.id}
              variant={choice.effects.length === 0 ? 'ghost' : 'primary'}
              disabled={!canAffordChoice(choice, isOptional, player.cash)}
              onClick={() => choose(choice.id)}
            >
              {texts.choiceLabel(choice.id)}
            </Button>
          ))}
        </div>
      </div>
    </Modal>
  );
}
