import type { Company, CompanyAnalysis, DebtLevel } from '@/game';
import { t } from '@/shared/i18n';
import {
  formatCompactMoney,
  formatPercent,
  formatPrice,
  formatRatio,
  formatSignedPercent,
  toneOf,
  type ValueTone,
} from '@/shared/format';
import { MetricGrid, MetricTile } from '@/shared/components';

const DEBT_TONES: Record<DebtLevel, ValueTone> = { LOW: 'up', MEDIUM: 'flat', HIGH: 'down' };

type CompanyFundamentalsProps = {
  company: Company;
  analysis: CompanyAnalysis;
};

function lastSurprise(company: Company): number | null {
  const report = company.lastEarnings;
  return report ? report.eps / report.expectedEps - 1 : null;
}

export function CompanyFundamentals({ company, analysis }: CompanyFundamentalsProps) {
  const surprise = lastSurprise(company);
  const peTone =
    analysis.valuation === 'CHEAP' ? 'up' : analysis.valuation === 'EXPENSIVE' ? 'down' : undefined;

  return (
    <MetricGrid>
      <MetricTile
        {...t().METRIC_TEXTS.pe}
        value={formatRatio(analysis.priceToEarnings)}
        tone={peTone}
        caption={`${t().METRIC_TEXTS.normalPe} ${formatRatio(analysis.normalPriceToEarnings)}`}
      />
      <MetricTile
        {...t().METRIC_TEXTS.eps}
        value={formatPrice(company.eps)}
        caption={`${t().METRIC_TEXTS.growth} ${formatSignedPercent(company.epsGrowth)}${t().METRIC_TEXTS.perYear}`}
      />
      <MetricTile
        {...t().METRIC_TEXTS.dividend}
        value={formatPrice(analysis.annualDividend)}
        tone={analysis.isHighDividend ? 'up' : undefined}
        caption={`${t().METRIC_TEXTS.yield} ${formatPercent(analysis.dividendYield)}`}
      />
      <MetricTile {...t().METRIC_TEXTS.marketCap} value={formatCompactMoney(analysis.marketCap)} />
      <MetricTile
        {...t().METRIC_TEXTS.debt}
        value={t().DEBT_LABELS[company.debtLevel]}
        tone={DEBT_TONES[company.debtLevel]}
      />
      <MetricTile
        {...t().METRIC_TEXTS.earnings}
        value={`${t().METRIC_TEXTS.inDays} ${analysis.daysToEarnings} ${t().METRIC_TEXTS.daysUnit}`}
        caption={
          surprise === null ? undefined : (
            <>
              {t().METRIC_TEXTS.lastSurprise}{' '}
              <span className={toneOf(surprise)}>{formatSignedPercent(surprise)}</span>{' '}
              {t().METRIC_TEXTS.vsForecast}
            </>
          )
        }
      />
    </MetricGrid>
  );
}
