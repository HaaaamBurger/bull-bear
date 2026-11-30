import type { Company, CompanyAnalysis, Valuation } from '@/game';
import type { BadgeTone } from '@/shared/components';
import { t } from '@/shared/i18n';

export type VerdictTag = { label: string; tone: BadgeTone };

const VALUATION_TONES: Record<Valuation, BadgeTone> = { CHEAP: 'up', FAIR: 'info', EXPENSIVE: 'down' };

export function buildVerdict(company: Company, analysis: CompanyAnalysis): VerdictTag[] {
  const tags: VerdictTag[] = [
    { label: t().VALUATION_LABELS[analysis.valuation], tone: VALUATION_TONES[analysis.valuation] },
  ];
  if (analysis.isHighDividend) tags.push({ label: t().VERDICT_TEXTS.highDividend, tone: 'up' });
  if (company.payoutRatio === 0) tags.push({ label: t().VERDICT_TEXTS.noDividend, tone: 'flat' });
  if (analysis.isFastGrowth) tags.push({ label: t().VERDICT_TEXTS.fastGrowth, tone: 'up' });
  if (company.epsGrowth < 0) tags.push({ label: t().VERDICT_TEXTS.shrinking, tone: 'down' });
  if (company.debtLevel === 'HIGH') tags.push({ label: t().VERDICT_TEXTS.highDebt, tone: 'accent' });
  return tags;
}
