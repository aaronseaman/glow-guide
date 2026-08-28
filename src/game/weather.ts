import type { WeatherId } from '../db/types';

/**
 * Daily weather is the informal read. It is explicitly not a clinical measure, and the
 * copy avoids anything that could be mistaken for one.
 */
export interface WeatherOption {
  id: WeatherId;
  label: string;
  glyph: string;
  /** What the guide says back. Never corrective, never brightening. */
  reply: string;
}

export const WEATHER_OPTIONS: WeatherOption[] = [
  { id: 'bright', label: 'Bright', glyph: 'sun', reply: 'Good. It doesn’t have to last to be real.' },
  { id: 'soft', label: 'Soft', glyph: 'cloud-sun', reply: 'Soft is a fine place to be.' },
  { id: 'heavy', label: 'Heavy', glyph: 'cloud', reply: 'Heavy is a real forecast. It doesn’t need fixing right now.' },
  { id: 'stormy', label: 'Stormy', glyph: 'storm', reply: 'That sounds like a lot. I’ll keep things very small today.' },
  { id: 'numb', label: 'Flat', glyph: 'snow', reply: 'Flat is information, not failure.' },
];

export const WEATHER_BY_ID: Record<WeatherId, WeatherOption> = Object.fromEntries(
  WEATHER_OPTIONS.map((w) => [w.id, w]),
) as Record<WeatherId, WeatherOption>;

/** Hard weather means smaller quests, never fewer rewards. */
export function energyCeilingFor(weather: WeatherId | null): 'lowest' | 'low' | 'medium' {
  switch (weather) {
    case 'stormy':
    case 'numb':
      return 'lowest';
    case 'heavy':
      return 'low';
    default:
      return 'medium';
  }
}
