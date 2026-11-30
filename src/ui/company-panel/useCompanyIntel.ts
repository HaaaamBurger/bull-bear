import { absoluteTick, TICKS_PER_DAY } from '@/game';
import type { BadgeTone } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useActiveGame } from '@/store/hooks';

export type IntelLine = { id: string; text: string; tone: BadgeTone };

export function useCompanyIntel(companyId: string): IntelLine[] {
  const game = useActiveGame();
  const { analystCalls, insiderTips } = game.player.cards;
  const nowTick = absoluteTick(game);
  const calls = analystCalls
    .filter((call) => call.companyId === companyId)
    .map((call) => ({
      id: `analyst-${call.companyId}`,
      text: call.predictedBeat ? t().INTEL_TEXTS.analystBeat : t().INTEL_TEXTS.analystMiss,
      tone: (call.predictedBeat ? 'up' : 'down') as BadgeTone,
    }));
  const tips = insiderTips
    .filter((tip) => tip.companyId === companyId)
    .map((tip) => {
      const days = Math.max(1, Math.ceil((tip.revealTick - nowTick) / TICKS_PER_DAY));
      const text = tip.isPositive
        ? t().INTEL_TEXTS.insiderPositive(days)
        : t().INTEL_TEXTS.insiderNegative(days);
      return { id: `insider-${tip.revealTick}`, text, tone: (tip.isPositive ? 'up' : 'down') as BadgeTone };
    });
  return [...calls, ...tips];
}
