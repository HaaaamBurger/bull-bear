import type { Dictionary } from '../dictionary.types';

export const SECTOR_NAMES: Dictionary['SECTOR_NAMES'] = {
  tech: 'Technology',
  energy: 'Energy',
  banks: 'Banks',
};

export const COMPANY_DESCRIPTIONS: Dictionary['COMPANY_DESCRIPTIONS'] = {
  nova: 'Cloud services and AI',
  byte: 'Enterprise software and cybersecurity',
  pixl: 'Fast-growing game studio',
  volt: 'Power grids and distribution',
  petra: 'Oil and gas production',
  solr: 'Solar power plants',
  krona: 'The country’s largest retail bank',
  vault: 'Investment bank and broker',
  dron: 'Tiny drone-delivery startup. Few shares, the price moves easily',
  wind: 'Local wind-farm co-op with generous dividends',
  home: 'Small hometown credit union',
};

export const PROFESSION_NAMES: Dictionary['PROFESSION_NAMES'] = {
  programmer: 'Programmer',
  teacher: 'Teacher',
  doctor: 'Doctor',
  manager: 'Manager',
};

export const LEDGER_NAMES: Dictionary['LEDGER_NAMES'] = {
  rent: 'Rent',
  food: 'Food and household',
  other: 'Other expenses',
  'car-loan': 'Car loan',
  'credit-card': 'Credit card',
  'student-loan': 'Student loan',
  mortgage: 'Mortgage',
  pet: 'Dog care',
  'rental-apartment': 'Rental apartment',
  'rental-mortgage': 'Apartment mortgage',
  'coffee-shop': 'Coffee shop stake',
  garages: 'Garage units',
  'vending-machines': 'Coffee vending machines',
  'online-store': 'Online store',
  'studio-flat': 'Rental studio',
  'studio-mortgage': 'Studio mortgage',
  'parking-spots': 'Parking spots',
  'storage-units': 'Storage units',
  laundromat: 'Self-service laundromat',
  'laundromat-loan': 'Laundromat loan',
  duplex: 'Rental duplex',
  'duplex-mortgage': 'Duplex mortgage',
  'margin-loan': 'Margin loan',
  'family-support': 'Support for parents',
  child: 'Child expenses',
  'rent-increase': 'Rent increase',
};

export const NEWS_HEADLINES: Dictionary['NEWS_HEADLINES'] = {
  'company-new-product': '{company} unveils a product everyone is talking about',
  'company-ceo-leaves': '{company} CEO resigns unexpectedly',
  'company-lawsuit': '{company} hit with a high-profile lawsuit',
  'company-big-contract': '{company} signs a major government contract',
  'company-buyback': '{company} announces a share buyback',
  'company-accounting-scandal': 'Auditors find holes in {company} accounts',
  'company-takeover-rumor': 'Rumors swirl of a takeover of {company}',
  'company-data-breach': '{company} suffers a massive data breach',
  'company-dividend-raise': '{company} promises higher dividends',
  'company-factory-fire': 'Fire at {company}’s main facility',
  'sector-regulation-tightening': 'Government tightens rules for the {sector} sector',
  'sector-subsidies': '{sector} sector to receive state subsidies',
  'sector-demand-surge': 'Demand in {sector} breaks records',
  'sector-supply-shock': 'Supply disruptions hit the {sector} sector',
  'sector-tax-break': 'Tax breaks for {sector} companies',
  'sector-analyst-downgrade': 'Analysts downgrade the {sector} sector',
  'market-rate-cut': 'Central bank cuts interest rates',
  'market-rate-hike': 'Central bank raises interest rates',
  'market-inflation-high': 'Inflation comes in above forecasts',
  'market-inflation-cooling': 'Inflation cools below forecasts',
  'market-gdp-growth': 'GDP grows faster than expected',
  'market-trade-war': 'Trade war between major economies escalates',
  'market-foreign-investors': 'Foreign investors return to the market',
  'noise-company-influencer': 'Famous blogger calls {company} “the stock of the decade”',
  'noise-company-forum-panic': 'Forums panic over {company}: “crash incoming!”',
  'noise-company-logo': '{company} refreshes its logo',
  'noise-company-office': '{company} moves to a new office',
  'noise-sector-hype': 'Chat channels say “go all in on {sector}”',
  'noise-sector-conference': 'Annual {sector} sector conference takes place',
  'noise-market-guru': 'Famous “guru” predicts a crash for the fourth time this year',
  'noise-market-astrology': 'Astrologers promise the market a “month of growth”',
};

export const EARNINGS_HEADLINES: Dictionary['EARNINGS_HEADLINES'] = {
  beat: '{company}: ${eps} per share — beats the ${expected} forecast',
  miss: '{company}: ${eps} per share — misses the ${expected} forecast',
  inline: '{company}: ${eps} per share, in line with expectations',
};

export const LIFE_EVENT_TEXTS: Dictionary['LIFE_EVENT_TEXTS'] = {
  'car-repair': {
    title: 'Car repair',
    description: 'The gearbox broke. Without the car you can’t get to work.',
    choices: { pay: 'Pay for the repair (−{cash})' },
  },
  dentist: {
    title: 'Dentist visit',
    description: 'A tooth has hurt for a week. You can’t put it off any longer.',
    choices: { pay: 'Get it treated (−{cash})' },
  },
  'new-phone': {
    title: 'New smartphone',
    description: 'A new model is out. Your old phone still works, but...',
    choices: { buy: 'Buy it (−{cash})', decline: 'The old one will do' },
  },
  pet: {
    title: 'Dog at the door',
    description:
      'A dog is sitting at your door, looking you in the eye. Keeping it will cost money every month.',
    choices: { adopt: 'Take it home (+{expense}/mo expenses)', decline: 'Take it to a shelter' },
  },
  'medical-emergency': {
    title: 'Emergency surgery',
    description:
      'Ambulance, hospital, surgery. Insurance didn’t cover everything — the rest of the bill is yours.',
    choices: { pay: 'Pay for treatment (−{cash})' },
  },
  lawsuit: {
    title: 'Lawsuit',
    description: 'A former partner is suing you. The richer you are, the bigger the claim.',
    choices: { pay: 'Settle the case (−{cash})' },
  },
  'tax-audit': {
    title: 'Tax audit',
    description: 'Inspectors found errors in your past returns. Back taxes plus a fine.',
    choices: { pay: 'Pay up (−{cash})' },
  },
  'flooded-neighbors': {
    title: 'Flooded the neighbours',
    description: 'A pipe burst and the water went two floors down. Their repairs are on you.',
    choices: { pay: 'Cover the damage (−{cash})' },
  },
  burglary: {
    title: 'Burglary',
    description: 'Thieves broke in while you were away. Electronics and the door need replacing.',
    choices: { pay: 'Replace what was lost (−{cash})' },
  },
  'family-help': {
    title: 'Your parents need help',
    description:
      'Your parents can’t cover repairs and medicine. Saying no isn’t an option — only how to help.',
    choices: { 'lump-sum': 'Pay at once (−{cash})', monthly: 'Help every month (+{expense}/mo)' },
  },
  newborn: {
    title: 'New family member',
    description: 'You had a baby! Happiness is priceless — diapers, doctors and daycare are not.',
    choices: { accept: 'Congratulations! (+{expense}/mo expenses)' },
  },
  'rent-increase': {
    title: 'Rent goes up',
    description: 'Your landlord raised the rent. Moving would cost even more, so you pay.',
    choices: { accept: 'Accept (+{expense}/mo expenses)' },
  },
  'rental-apartment': {
    title: 'Rental apartment',
    description: 'A one-bedroom flat: $8,000 down, the rest on a mortgage. A tenant is already lined up.',
    choices: { buy: 'Buy (−$8,000, +$650/mo rent)', decline: 'Pass' },
  },
  'coffee-shop-share': {
    title: 'Coffee shop stake',
    description: 'A friend is opening a coffee shop and offers you a 20% stake.',
    choices: { buy: 'Invest (−$5,000, +$220/mo)', decline: 'Pass' },
  },
  'garage-boxes': {
    title: 'Garage units',
    description: 'Three garages near a new building are for sale. You can rent them out right away.',
    choices: { buy: 'Buy (−$12,000, +$330/mo)', decline: 'Pass' },
  },
  'vending-machines': {
    title: 'Coffee vending machines',
    description: 'Two machines in an office building, sold together with the spot lease.',
    choices: { buy: 'Buy (−{cash}, +{income}/mo)', decline: 'Pass' },
  },
  'online-store': {
    title: 'Online store',
    description: 'A small phone-case shop: suppliers and ads are already set up.',
    choices: { buy: 'Buy (−{cash}, +{income}/mo)', decline: 'Pass' },
  },
  'studio-flat': {
    title: 'Rental studio',
    description:
      'A studio near the university: small down payment, the rest on a mortgage. Students are queuing.',
    choices: { buy: 'Buy (−{cash}, +{income}/mo net)', decline: 'Pass' },
  },
  'parking-spots': {
    title: 'Parking spots',
    description: 'Three spots in an underground garage downtown. Demand is steady.',
    choices: { buy: 'Buy (−{cash}, +{income}/mo)', decline: 'Pass' },
  },
  'storage-units': {
    title: 'Storage units',
    description: 'A row of self-storage units. Tenants pay monthly and rarely leave.',
    choices: { buy: 'Buy (−{cash}, +{income}/mo)', decline: 'Pass' },
  },
  laundromat: {
    title: 'Self-service laundromat',
    description: 'The owner is moving abroad and selling. The bank lends the rest.',
    choices: { buy: 'Buy (−{cash}, +{income}/mo net)', decline: 'Pass' },
  },
  duplex: {
    title: 'Rental duplex',
    description:
      'A two-family house with both halves rented out. Large down payment, the rest on a mortgage.',
    choices: { buy: 'Buy (−{cash}, +{income}/mo net)', decline: 'Pass' },
  },
  promotion: {
    title: 'Promotion',
    description: 'Management noticed your work.',
    choices: { accept: 'Accept (+$400 salary)' },
  },
  layoff: {
    title: 'Layoffs',
    description: 'The company is cutting staff. You found a new job, but it pays less.',
    choices: { accept: 'Accept (−$500 salary)' },
  },
  'side-gig': {
    title: 'Side gig',
    description: 'You are offered an evening side job. Less free time, more money.',
    choices: { accept: 'Take it (+$250 salary)', decline: 'Pass' },
  },
  'tax-refund': {
    title: 'Tax refund',
    description: 'The state returned overpaid tax.',
    choices: { accept: 'Collect (+$900)' },
  },
};
