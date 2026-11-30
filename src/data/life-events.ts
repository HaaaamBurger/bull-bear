import type { LifeEvent } from '@/game/types';

export const LIFE_EVENTS: LifeEvent[] = [
  {
    id: 'car-repair',
    type: 'EXPENSE',
    weight: 3,
    choices: [{ id: 'pay', effects: [{ kind: 'CASH', amount: -1200, netWorthShare: 0.015 }] }],
  },
  {
    id: 'dentist',
    type: 'EXPENSE',
    weight: 3,
    choices: [{ id: 'pay', effects: [{ kind: 'CASH', amount: -600, netWorthShare: 0.008 }] }],
  },
  {
    id: 'new-phone',
    type: 'EXPENSE',
    weight: 2,
    choices: [
      { id: 'buy', effects: [{ kind: 'CASH', amount: -1000 }] },
      { id: 'decline', effects: [] },
    ],
  },
  {
    id: 'pet',
    type: 'EXPENSE',
    weight: 1,
    choices: [
      {
        id: 'adopt',
        effects: [{ kind: 'ADD_EXPENSE', expense: { id: 'pet', nameKey: 'pet', amount: 120 } }],
      },
      { id: 'decline', effects: [] },
    ],
  },
  {
    id: 'medical-emergency',
    type: 'EXPENSE',
    weight: 2,
    choices: [{ id: 'pay', effects: [{ kind: 'CASH', amount: -2500, netWorthShare: 0.05 }] }],
  },
  {
    id: 'lawsuit',
    type: 'EXPENSE',
    weight: 1,
    choices: [{ id: 'pay', effects: [{ kind: 'CASH', amount: -2000, netWorthShare: 0.07 }] }],
  },
  {
    id: 'tax-audit',
    type: 'EXPENSE',
    weight: 2,
    choices: [{ id: 'pay', effects: [{ kind: 'CASH', amount: -1500, netWorthShare: 0.04 }] }],
  },
  {
    id: 'flooded-neighbors',
    type: 'EXPENSE',
    weight: 2,
    choices: [{ id: 'pay', effects: [{ kind: 'CASH', amount: -1800, netWorthShare: 0.03 }] }],
  },
  {
    id: 'burglary',
    type: 'EXPENSE',
    weight: 1,
    choices: [{ id: 'pay', effects: [{ kind: 'CASH', amount: -1500, netWorthShare: 0.03 }] }],
  },
  {
    id: 'family-help',
    type: 'EXPENSE',
    weight: 2,
    choices: [
      { id: 'lump-sum', effects: [{ kind: 'CASH', amount: -2000, netWorthShare: 0.04 }] },
      {
        id: 'monthly',
        effects: [
          { kind: 'ADD_EXPENSE', expense: { id: 'family-support', nameKey: 'family-support', amount: 300 } },
        ],
      },
    ],
  },
  {
    id: 'newborn',
    type: 'EXPENSE',
    weight: 1,
    choices: [
      {
        id: 'accept',
        effects: [{ kind: 'ADD_EXPENSE', expense: { id: 'child', nameKey: 'child', amount: 500 } }],
      },
    ],
  },
  {
    id: 'rent-increase',
    type: 'EXPENSE',
    weight: 2,
    choices: [
      {
        id: 'accept',
        effects: [
          { kind: 'ADD_EXPENSE', expense: { id: 'rent-increase', nameKey: 'rent-increase', amount: 150 } },
        ],
      },
    ],
  },
  {
    id: 'rental-apartment',
    type: 'OPPORTUNITY',
    weight: 2,
    choices: [
      {
        id: 'buy',
        effects: [
          { kind: 'CASH', amount: -8000 },
          {
            kind: 'ADD_ASSET',
            asset: { id: 'rental-apartment', nameKey: 'rental-apartment', cost: 48000, monthlyIncome: 650 },
          },
          {
            kind: 'ADD_LIABILITY',
            liability: {
              id: 'rental-mortgage',
              nameKey: 'rental-mortgage',
              balance: 40000,
              monthlyPayment: 380,
            },
          },
        ],
      },
      { id: 'decline', effects: [] },
    ],
  },
  {
    id: 'coffee-shop-share',
    type: 'OPPORTUNITY',
    weight: 2,
    choices: [
      {
        id: 'buy',
        effects: [
          { kind: 'CASH', amount: -5000 },
          {
            kind: 'ADD_ASSET',
            asset: { id: 'coffee-shop', nameKey: 'coffee-shop', cost: 5000, monthlyIncome: 220 },
          },
        ],
      },
      { id: 'decline', effects: [] },
    ],
  },
  {
    id: 'garage-boxes',
    type: 'OPPORTUNITY',
    weight: 1,
    choices: [
      {
        id: 'buy',
        effects: [
          { kind: 'CASH', amount: -12000 },
          {
            kind: 'ADD_ASSET',
            asset: { id: 'garages', nameKey: 'garages', cost: 12000, monthlyIncome: 330 },
          },
        ],
      },
      { id: 'decline', effects: [] },
    ],
  },
  {
    id: 'promotion',
    type: 'INCOME_CHANGE',
    weight: 2,
    choices: [{ id: 'accept', effects: [{ kind: 'SALARY', amount: 400 }] }],
  },
  {
    id: 'layoff',
    type: 'INCOME_CHANGE',
    weight: 1,
    choices: [{ id: 'accept', effects: [{ kind: 'SALARY', amount: -500 }] }],
  },
  {
    id: 'side-gig',
    type: 'INCOME_CHANGE',
    weight: 2,
    choices: [
      { id: 'accept', effects: [{ kind: 'SALARY', amount: 250 }] },
      { id: 'decline', effects: [] },
    ],
  },
  {
    id: 'tax-refund',
    type: 'INCOME_CHANGE',
    weight: 2,
    choices: [{ id: 'accept', effects: [{ kind: 'CASH', amount: 900 }] }],
  },
];
