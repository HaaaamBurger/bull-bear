import type { Dictionary } from '../dictionary.types';

export const INDEX_TEXTS: Dictionary['INDEX_TEXTS'] = {
  ticker: 'BBX',
  name: 'BullBear Index',
  description: 'Every company on the exchange, weighted by market cap — our market’s S&P 500',
  panelTitle: 'Index',
  hudLabel: 'BBX Index',
  points: 'pts',
  dayChange: { label: 'Today', hint: 'Change since the previous day’s close.' },
  sinceStart: { label: 'Since start', hint: 'How the whole market moved since you started playing.' },
  yearChange: { label: '1 year', hint: 'Index change over the last 12 months.' },
  composition: 'Index composition',
  weight: 'Weight',
  company: 'Company',
  companyDay: 'Today',
  notAvailable: '—',
  fundTitle: 'BBX index fund — buy the whole market in one trade',
  fundPrice: { label: 'Unit price', hint: 'A fund unit rises and falls together with the whole market.' },
  fundDividend: {
    label: 'Dividend / yr',
    hint: 'The fund collects every company’s dividends by weight and pays you monthly.',
  },
  yield: 'yield',
};
