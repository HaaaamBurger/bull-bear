import { TARGET_NET_WORTH } from '@/game';
import { ProgressBar } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatMoney, formatPercent } from '@/shared/format';
import { useFinancialSummary } from '@/store/hooks';
import styles from './Hud.module.css';

const GOAL_MILESTONES = [0.25, 0.5, 0.75] as const;

export function GoalMeter() {
  const { netWorth, goalProgress } = useFinancialSummary();
  return (
    <div className={styles.goal}>
      <span className={styles.label}>
        {t().HUD_TEXTS.goal} {formatMoney(TARGET_NET_WORTH)} · {formatPercent(Math.max(0, goalProgress))}
      </span>
      <ProgressBar ratio={goalProgress} label={t().HUD_TEXTS.goal} milestones={GOAL_MILESTONES} />
      <span className={styles.caption}>
        {t().HUD_TEXTS.goalCaption} {formatMoney(netWorth)} {t().HUD_TEXTS.goalOf}{' '}
        {formatMoney(TARGET_NET_WORTH)}
      </span>
    </div>
  );
}
