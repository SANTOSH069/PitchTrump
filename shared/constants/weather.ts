/**
 * Weather effects and modifiers
 * From PRD §6.2
 */

export interface WeatherEffect {
  type: string;
  name: string;
  description: string;
  powerMultiplier: number; // Impact on card power
  srModifier: number; // Strike rate modifier
  economyModifier: number; // Economy modifier for bowlers
}

export const WEATHER_EFFECTS: Record<string, WeatherEffect> = {
  SUNNY: {
    type: 'SUNNY',
    name: 'Sunny',
    description: 'Clear skies, good for batting',
    powerMultiplier: 1.1,
    srModifier: 5,
    economyModifier: 0.9,
  },
  CLOUDY: {
    type: 'CLOUDY',
    name: 'Cloudy',
    description: 'Overcast, ball may move',
    powerMultiplier: 1.0,
    srModifier: -2,
    economyModifier: 1.15,
  },
  RAINY: {
    type: 'RAINY',
    name: 'Rainy',
    description: 'Wet outfield, unpredictable',
    powerMultiplier: 0.85,
    srModifier: -10,
    economyModifier: 1.05,
  },
  HUMID: {
    type: 'HUMID',
    name: 'Humid',
    description: 'Sweat and grip issues',
    powerMultiplier: 0.95,
    srModifier: -3,
    economyModifier: 0.85, // Bowlers favor humid conditions
  },
  DEW: {
    type: 'DEW',
    name: 'Dew',
    description: 'Wet ball, hard to grip',
    powerMultiplier: 0.9,
    srModifier: 15, // Batters can score easily
    economyModifier: 1.3, // Bowlers struggle with dew
  },
};

export const PITCH_WEATHER_COMPATIBILITY: Record<string, Record<string, number>> = {
  FLAT: {
    SUNNY: 1.15,
    CLOUDY: 1.0,
    RAINY: 0.85,
    HUMID: 0.95,
    DEW: 0.9,
  },
  GREEN: {
    SUNNY: 0.9,
    CLOUDY: 1.2,
    RAINY: 0.95,
    HUMID: 1.05,
    DEW: 0.85,
  },
  TURNING: {
    SUNNY: 1.1,
    CLOUDY: 0.95,
    RAINY: 0.8,
    HUMID: 1.15,
    DEW: 0.9,
  },
  BOUNCY: {
    SUNNY: 1.2,
    CLOUDY: 1.0,
    RAINY: 0.9,
    HUMID: 0.95,
    DEW: 0.85,
  },
  DUSTY: {
    SUNNY: 1.05,
    CLOUDY: 0.9,
    RAINY: 0.7,
    HUMID: 1.1,
    DEW: 0.8,
  },
};

export const getWeatherEffect = (weatherType: string): WeatherEffect => {
  return WEATHER_EFFECTS[weatherType] || WEATHER_EFFECTS.SUNNY;
};

export const getPitchWeatherCompatibility = (
  pitchType: string,
  weatherType: string
): number => {
  return PITCH_WEATHER_COMPATIBILITY[pitchType]?.[weatherType] ?? 1.0;
};
