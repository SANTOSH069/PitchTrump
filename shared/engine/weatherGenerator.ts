/**
 * Weather generator
 * Deterministic weighted random weather selection
 */

import { Weather } from '../types/match';
import { SeededRandom } from './seededRandom';

export const WEATHER_WEIGHTS = {
  [Weather.SUNNY]: 0.35,
  [Weather.CLOUDY]: 0.25,
  [Weather.RAINY]: 0.15,
  [Weather.HUMID]: 0.15,
  [Weather.DEW]: 0.1,
};

/**
 * Generate a weather condition from weighted distribution
 */
export const generateWeather = (rng: SeededRandom): Weather => {
  const random = rng.next();
  let cumulative = 0;

  for (const [weather, weight] of Object.entries(WEATHER_WEIGHTS)) {
    cumulative += weight;
    if (random < cumulative) {
      return weather as Weather;
    }
  }

  return Weather.SUNNY; // Fallback
};

/**
 * Get all available weather types
 */
export const getWeatherTypes = (): Weather[] => {
  return Object.keys(WEATHER_WEIGHTS) as Weather[];
};
