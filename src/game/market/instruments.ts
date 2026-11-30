import { INDEX_FUND_ID, INDEX_FUND_UNITS, MONTHS_PER_YEAR } from '../config';
import { roundMoney, sumBy } from '../math';
import type { Company } from '../types';
import { dailyVolume } from './liquidity';
import { totalMarketCap } from './market-index';

export type Instrument = {
  id: string;
  price: number;
  monthlyDividendPerShare: number;
  dailyVolume: number;
};

export function monthlyDividendPerShare(company: Company): number {
  return (company.eps * company.payoutRatio) / MONTHS_PER_YEAR;
}

export function indexFundPrice(companies: Company[]): number {
  return roundMoney(totalMarketCap(companies) / INDEX_FUND_UNITS);
}

export function indexFundMonthlyDividend(companies: Company[]): number {
  return (
    sumBy(companies, (company) => monthlyDividendPerShare(company) * company.sharesOutstanding) /
    INDEX_FUND_UNITS
  );
}

export function isIndexFund(instrumentId: string): boolean {
  return instrumentId === INDEX_FUND_ID;
}

function indexFund(companies: Company[]): Instrument {
  return {
    id: INDEX_FUND_ID,
    price: indexFundPrice(companies),
    monthlyDividendPerShare: indexFundMonthlyDividend(companies),
    dailyVolume: Number.POSITIVE_INFINITY,
  };
}

function companyInstrument(company: Company): Instrument {
  return {
    id: company.id,
    price: company.price,
    monthlyDividendPerShare: monthlyDividendPerShare(company),
    dailyVolume: dailyVolume(company),
  };
}

export function findInstrument(companies: Company[], instrumentId: string): Instrument | undefined {
  if (isIndexFund(instrumentId)) return indexFund(companies);
  const company = companies.find((candidate) => candidate.id === instrumentId);
  return company ? companyInstrument(company) : undefined;
}
