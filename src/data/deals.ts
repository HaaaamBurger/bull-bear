import type { LifeEvent, LifeEventChoice } from '@/game/types';

type DealTerms = {
  assetId: string;
  downPayment: number;
  assetCost: number;
  monthlyIncome: number;
  loan?: { id: string; balance: number; monthlyPayment: number };
};

const DECLINE: LifeEventChoice = { id: 'decline', effects: [] };

function buyChoice({ assetId, downPayment, assetCost, monthlyIncome, loan }: DealTerms): LifeEventChoice {
  const asset = { id: assetId, nameKey: assetId, cost: assetCost, monthlyIncome };
  const loanEffects = loan
    ? [{ kind: 'ADD_LIABILITY' as const, liability: { ...loan, nameKey: loan.id } }]
    : [];
  return {
    id: 'buy',
    effects: [{ kind: 'CASH', amount: -downPayment }, { kind: 'ADD_ASSET', asset }, ...loanEffects],
  };
}

function deal(id: string, weight: number, terms: DealTerms): LifeEvent {
  return { id, type: 'OPPORTUNITY', weight, choices: [buyChoice(terms), DECLINE] };
}

export const DEALS: LifeEvent[] = [
  deal('vending-machines', 3, {
    assetId: 'vending-machines',
    downPayment: 2500,
    assetCost: 2500,
    monthlyIncome: 90,
  }),
  deal('online-store', 2, {
    assetId: 'online-store',
    downPayment: 3500,
    assetCost: 3500,
    monthlyIncome: 120,
  }),
  deal('studio-flat', 2, {
    assetId: 'studio-flat',
    downPayment: 4000,
    assetCost: 32000,
    monthlyIncome: 430,
    loan: { id: 'studio-mortgage', balance: 28000, monthlyPayment: 270 },
  }),
  deal('coffee-shop-share', 2, {
    assetId: 'coffee-shop',
    downPayment: 5000,
    assetCost: 5000,
    monthlyIncome: 220,
  }),
  deal('parking-spots', 2, {
    assetId: 'parking-spots',
    downPayment: 6000,
    assetCost: 6000,
    monthlyIncome: 190,
  }),
  deal('rental-apartment', 2, {
    assetId: 'rental-apartment',
    downPayment: 8000,
    assetCost: 48000,
    monthlyIncome: 650,
    loan: { id: 'rental-mortgage', balance: 40000, monthlyPayment: 380 },
  }),
  deal('storage-units', 1, {
    assetId: 'storage-units',
    downPayment: 9000,
    assetCost: 9000,
    monthlyIncome: 280,
  }),
  deal('garage-boxes', 1, { assetId: 'garages', downPayment: 12000, assetCost: 12000, monthlyIncome: 330 }),
  deal('laundromat', 1, {
    assetId: 'laundromat',
    downPayment: 15000,
    assetCost: 60000,
    monthlyIncome: 1100,
    loan: { id: 'laundromat-loan', balance: 45000, monthlyPayment: 600 },
  }),
  deal('duplex', 1, {
    assetId: 'duplex',
    downPayment: 20000,
    assetCost: 110000,
    monthlyIncome: 1500,
    loan: { id: 'duplex-mortgage', balance: 90000, monthlyPayment: 800 },
  }),
];
