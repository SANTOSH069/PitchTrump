/**
 * Stadium data and constants
 * Phase 1 MVP: Only Vizag is unlocked
 */

import { Stadium, VenueModifierData } from '../types/stadium';

export const VIZAG_STADIUM: Stadium = {
  id: 'vizag-arun-jaitley',
  name: 'Arun Jaitley Stadium',
  city: 'Visakhapatnam',
  capacity: 27000,
  boundaryLength: 78,
  altitude: 7,
  isLocked: false,
  modifiers: [
    { pitch: 'FLAT', multiplier: 1.15 }, // +15% on flat pitch
    { pitch: 'GREEN', multiplier: 0.9 }, // -10% on green
    { pitch: 'TURNING', multiplier: 1.05 },
    { pitch: 'BOUNCY', multiplier: 1.2 }, // +20% on bouncy
    { pitch: 'DUSTY', multiplier: 1.1 },
  ],
  createdAt: new Date('2026-05-01'),
  updatedAt: new Date('2026-05-01'),
};

// Other stadiums (locked in Phase 1, for context)
export const OTHER_STADIUMS: Stadium[] = [
  {
    id: 'eden-gardens',
    name: 'Eden Gardens',
    city: 'Kolkata',
    capacity: 66875,
    boundaryLength: 80,
    altitude: 9,
    isLocked: true,
    unlockedAt: undefined, // Locked for Phase 1
    modifiers: [
      { pitch: 'FLAT', multiplier: 1.1 },
      { pitch: 'GREEN', multiplier: 1.15 },
      { pitch: 'TURNING', multiplier: 0.95 },
      { pitch: 'BOUNCY', multiplier: 1.0 },
      { pitch: 'DUSTY', multiplier: 0.9 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },
  {
    id: 'ipl-dcl',
    name: 'IPL Delhi Cricket League',
    city: 'Delhi',
    capacity: 41820,
    boundaryLength: 75,
    altitude: 216,
    isLocked: true,
    modifiers: [
      { pitch: 'FLAT', multiplier: 1.2 },
      { pitch: 'GREEN', multiplier: 0.85 },
      { pitch: 'TURNING', multiplier: 1.1 },
      { pitch: 'BOUNCY', multiplier: 1.05 },
      { pitch: 'DUSTY', multiplier: 1.15 },
    ],
    createdAt: new Date('2026-05-01'),
    updatedAt: new Date('2026-05-01'),
  },
];

/**
 * Venue modifier lookup
 * Used by match engine
 */
export const VENUE_MODIFIERS: VenueModifierData[] = [
  // Vizag
  { stadiumId: 'vizag-arun-jaitley', pitchType: 'FLAT', powerMultiplier: 1.15 },
  { stadiumId: 'vizag-arun-jaitley', pitchType: 'GREEN', powerMultiplier: 0.9 },
  { stadiumId: 'vizag-arun-jaitley', pitchType: 'TURNING', powerMultiplier: 1.05 },
  { stadiumId: 'vizag-arun-jaitley', pitchType: 'BOUNCY', powerMultiplier: 1.2 },
  { stadiumId: 'vizag-arun-jaitley', pitchType: 'DUSTY', powerMultiplier: 1.1 },
];

export const getVenueModifier = (
  stadiumId: string,
  pitchType: string
): number => {
  const modifier = VENUE_MODIFIERS.find(
    (m) => m.stadiumId === stadiumId && m.pitchType === pitchType
  );
  return modifier?.powerMultiplier ?? 1.0;
};

export const STADIUMS = [VIZAG_STADIUM, ...OTHER_STADIUMS];

export const getStadiumById = (id: string): Stadium | undefined => {
  return STADIUMS.find((s) => s.id === id);
};

export const getUnlockedStadiums = (): Stadium[] => {
  return STADIUMS.filter((s) => !s.isLocked);
};
