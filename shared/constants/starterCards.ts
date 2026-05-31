/**
 * 8 Starter Card Archetypes
 * Fictional IPL players for MVP
 * From PRD §5.1
 */

import { CardArchetype, CardRole, CardRarity, CardTeam } from '../types/card';

export const STARTER_CARDS: CardArchetype[] = [
  {
    id: 'power-hitter-1',
    name: 'Power Hitter',
    role: CardRole.BATSMAN,
    team: CardTeam.MI,
    description:
      'Explosive batsman who dominates on flat pitches with aggressive stroke-play',
    baseStats: {
      power: 72,
      runs: 890,
      strikeRate: 156.2,
      average: 38.5,
    },
    rarity: CardRarity.COMMON,
    ability: {
      id: 'ability-flat-pitch',
      name: 'Flat Track Bully',
      description: 'On flat pitches, strike rate increases by 15%',
      triggers: [
        {
          fieldName: 'pitch_type',
          operator: '==',
          value: 'FLAT',
        },
      ],
      effects: [
        {
          stat: 'sr',
          modifierValue: 15,
          modifierType: 'percentage',
        },
      ],
    },
    weakness: {
      id: 'weakness-green-pitch',
      name: 'Green Pitch Vulnerability',
      description: 'On green pitches, strike rate decreases by 20%',
      triggers: [
        {
          fieldName: 'pitch_type',
          operator: '==',
          value: 'GREEN',
        },
      ],
      penalties: [
        {
          stat: 'sr',
          modifierValue: -20,
          modifierType: 'percentage',
        },
      ],
    },
    venueCompatibilities: [
      { stadiumId: 'vizag-arun-jaitley', compatibilityScore: 4 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },

  {
    id: 'anchor-pro-2',
    name: 'Anchor Pro',
    role: CardRole.BATSMAN,
    team: CardTeam.CSK,
    description:
      'Steady accumulator who plays long innings and stabilizes the middle order',
    baseStats: {
      power: 68,
      runs: 1250,
      strikeRate: 128.5,
      average: 42.1,
    },
    rarity: CardRarity.COMMON,
    ability: {
      id: 'ability-middle-overs',
      name: 'Middle Order Stabilizer',
      description: 'During middle overs (7-15), average increases by 10',
      triggers: [
        {
          fieldName: 'over_phase',
          operator: '==',
          value: 'MIDDLE',
        },
      ],
      effects: [
        {
          stat: 'average',
          modifierValue: 10,
          modifierType: 'absolute',
        },
      ],
    },
    weakness: {
      id: 'weakness-fast-bowlers',
      name: 'Pace Vulnerability',
      description: 'Against pace bowlers, economy increases by 2',
      triggers: [
        {
          fieldName: 'opponent_role',
          operator: '==',
          value: 'BOWLER',
        },
      ],
      penalties: [
        {
          stat: 'economy',
          modifierValue: 2,
          modifierType: 'absolute',
        },
      ],
    },
    venueCompatibilities: [
      { stadiumId: 'vizag-arun-jaitley', compatibilityScore: 5 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },

  {
    id: 'spin-dasher-3',
    name: 'Spin Dasher',
    role: CardRole.BATSMAN,
    team: CardTeam.RCB,
    description: 'Aggressive against spin, plays unconventional strokes',
    baseStats: {
      power: 65,
      runs: 756,
      strikeRate: 142.8,
      average: 36.2,
    },
    rarity: CardRarity.COMMON,
    ability: {
      id: 'ability-vs-spin',
      name: 'Spin Smasher',
      description: 'Against spin bowlers, strike rate increases by 12%',
      triggers: [
        {
          fieldName: 'opponent_role',
          operator: '==',
          value: 'SPIN_BOWLER',
        },
      ],
      effects: [
        {
          stat: 'sr',
          modifierValue: 12,
          modifierType: 'percentage',
        },
      ],
    },
    weakness: {
      id: 'weakness-cloudy',
      name: 'Overcast Struggle',
      description: 'In cloudy conditions, strike rate decreases by 15%',
      triggers: [
        {
          fieldName: 'weather',
          operator: '==',
          value: 'CLOUDY',
        },
      ],
      penalties: [
        {
          stat: 'sr',
          modifierValue: -15,
          modifierType: 'percentage',
        },
      ],
    },
    venueCompatibilities: [
      { stadiumId: 'vizag-arun-jaitley', compatibilityScore: 3 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },

  {
    id: 'opening-ace-4',
    name: 'Opening Ace',
    role: CardRole.BATSMAN,
    team: CardTeam.KKR,
    description: 'Explosive opening batsman who dominates powerplay overs',
    baseStats: {
      power: 70,
      runs: 1420,
      strikeRate: 168.5,
      average: 35.8,
    },
    rarity: CardRarity.COMMON,
    ability: {
      id: 'ability-powerplay',
      name: 'Powerplay Dominator',
      description: 'During powerplay (overs 1-6), strike rate increases by 18%',
      triggers: [
        {
          fieldName: 'over_phase',
          operator: '==',
          value: 'POWERPLAY',
        },
      ],
      effects: [
        {
          stat: 'sr',
          modifierValue: 18,
          modifierType: 'percentage',
        },
      ],
    },
    weakness: {
      id: 'weakness-death-overs',
      name: 'Death Over Struggle',
      description: 'In death overs, power score decreases by 10',
      triggers: [
        {
          fieldName: 'over_phase',
          operator: '==',
          value: 'DEATH',
        },
      ],
      penalties: [
        {
          stat: 'power',
          modifierValue: -10,
          modifierType: 'absolute',
        },
      ],
    },
    venueCompatibilities: [
      { stadiumId: 'vizag-arun-jaitley', compatibilityScore: 4 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },

  {
    id: 'sweep-master-5',
    name: 'Sweep Master',
    role: CardRole.BATSMAN,
    team: CardTeam.RR,
    description: 'Master of unconventional shots, especially sweeps on turning pitches',
    baseStats: {
      power: 63,
      runs: 568,
      strikeRate: 151.2,
      average: 34.5,
    },
    rarity: CardRarity.RARE,
    ability: {
      id: 'ability-turning-pitch',
      name: 'Turning Track Mastery',
      description: 'On turning pitches, strike rate increases by 10%',
      triggers: [
        {
          fieldName: 'pitch_type',
          operator: '==',
          value: 'TURNING',
        },
      ],
      effects: [
        {
          stat: 'sr',
          modifierValue: 10,
          modifierType: 'percentage',
        },
      ],
    },
    weakness: {
      id: 'weakness-flat-pitch',
      name: 'Flat Track Vulnerability',
      description: 'On flat pitches, strike rate decreases by 12%',
      triggers: [
        {
          fieldName: 'pitch_type',
          operator: '==',
          value: 'FLAT',
        },
      ],
      penalties: [
        {
          stat: 'sr',
          modifierValue: -12,
          modifierType: 'percentage',
        },
      ],
    },
    venueCompatibilities: [
      { stadiumId: 'vizag-arun-jaitley', compatibilityScore: 3 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },

  {
    id: 'finisher-king-6',
    name: 'Finisher King',
    role: CardRole.BATSMAN,
    team: CardTeam.GT,
    description: 'Aggressive middle-order finisher who excels under pressure',
    baseStats: {
      power: 75,
      runs: 823,
      strikeRate: 149.8,
      average: 39.2,
    },
    rarity: CardRarity.RARE,
    ability: {
      id: 'ability-death-overs',
      name: 'Death Overs Specialist',
      description: 'In death overs (16-20), strike rate increases by 15%',
      triggers: [
        {
          fieldName: 'over_phase',
          operator: '==',
          value: 'DEATH',
        },
      ],
      effects: [
        {
          stat: 'sr',
          modifierValue: 15,
          modifierType: 'percentage',
        },
      ],
    },
    weakness: {
      id: 'weakness-early-overs',
      name: 'Early Over Liability',
      description: 'During powerplay, average decreases by 8',
      triggers: [
        {
          fieldName: 'over_phase',
          operator: '==',
          value: 'POWERPLAY',
        },
      ],
      penalties: [
        {
          stat: 'average',
          modifierValue: -8,
          modifierType: 'absolute',
        },
      ],
    },
    venueCompatibilities: [
      { stadiumId: 'vizag-arun-jaitley', compatibilityScore: 4 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },

  {
    id: 'pace-fury-7',
    name: 'Pace Fury',
    role: CardRole.BOWLER,
    team: CardTeam.SRH,
    description: 'Relentless fast bowler with yorkers and bouncer variations',
    baseStats: {
      power: 71,
      wickets: 156,
      economy: 8.45,
      average: 24.3,
    },
    rarity: CardRarity.COMMON,
    ability: {
      id: 'ability-humid',
      name: 'Humidity Mastery',
      description: 'In humid conditions, wicket probability increases by 20%',
      triggers: [
        {
          fieldName: 'weather',
          operator: '==',
          value: 'HUMID',
        },
      ],
      effects: [
        {
          stat: 'power',
          modifierValue: 20,
          modifierType: 'percentage',
        },
      ],
    },
    weakness: {
      id: 'weakness-dew',
      name: 'Dew Disadvantage',
      description: 'With dew in air, economy increases by 3',
      triggers: [
        {
          fieldName: 'weather',
          operator: '==',
          value: 'DEW',
        },
      ],
      penalties: [
        {
          stat: 'economy',
          modifierValue: 3,
          modifierType: 'absolute',
        },
      ],
    },
    venueCompatibilities: [
      { stadiumId: 'vizag-arun-jaitley', compatibilityScore: 4 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },

  {
    id: 'spin-wizard-8',
    name: 'Spin Wizard',
    role: CardRole.BOWLER,
    team: CardTeam.DC,
    description:
      'Cunning spinner who controls match tempo with variations and flight',
    baseStats: {
      power: 67,
      wickets: 142,
      economy: 7.92,
      average: 25.1,
    },
    rarity: CardRarity.COMMON,
    ability: {
      id: 'ability-turning-pitch-bowler',
      name: 'Turning Pitch Dominator',
      description: 'On turning pitches, economy decreases by 2 (better)',
      triggers: [
        {
          fieldName: 'pitch_type',
          operator: '==',
          value: 'TURNING',
        },
      ],
      effects: [
        {
          stat: 'economy',
          modifierValue: -2,
          modifierType: 'absolute',
        },
      ],
    },
    weakness: {
      id: 'weakness-flat-track-bowler',
      name: 'Flat Track Liability',
      description: 'On flat pitches, economy increases by 3',
      triggers: [
        {
          fieldName: 'pitch_type',
          operator: '==',
          value: 'FLAT',
        },
      ],
      penalties: [
        {
          stat: 'economy',
          modifierValue: 3,
          modifierType: 'absolute',
        },
      ],
    },
    venueCompatibilities: [
      { stadiumId: 'vizag-arun-jaitley', compatibilityScore: 4 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },
];

export const getStarterCardById = (id: string): CardArchetype | undefined => {
  return STARTER_CARDS.find((card) => card.id === id);
};

export const getStarterCardsByRole = (
  role: CardRole
): CardArchetype[] => {
  return STARTER_CARDS.filter((card) => card.role === role);
};

export const STARTER_CARD_IDS = STARTER_CARDS.map((card) => card.id);
