import { MILESTONES, type Milestone } from '../content/milestones';
import type { Attempt, Unlock, Wallet, WeatherEntry } from '../db/types';

/**
 * Progression is cumulative and one-directional. There is no streak anywhere in this
 * file, and no metric that can decrease.
 */
export interface ProgressMetrics {
  stars: number;
  attempts: number;
  /** Times she asked another human for something. */
  asks: number;
  /** Days where she logged weather honestly, of any kind. */
  honestDays: number;
  /** Reflections answered — the raw material for "what helps me". */
  learned: number;
  /** Days logged heavy or stormy where she still did something. */
  hardDaysShownUp: number;
}

const ASK_QUEST_IDS = new Set([
  'village-ask-directly',
  'village-accept-help',
  'village-send-message',
  'village-book-the-appointment',
  'rel-one-specific-ask',
  'rel-name-a-boundary',
  'rel-tell-them-hard-part',
  'mojo-tell-them-one-thing',
  'mojo-raise-pain-with-clinician',
]);

export function computeMetrics(
  wallet: Wallet,
  attempts: Attempt[],
  weather: WeatherEntry[],
): ProgressMetrics {
  const hardDays = new Set(
    weather.filter((w) => w.weather === 'heavy' || w.weather === 'stormy').map((w) => w.day),
  );

  return {
    stars: wallet.stars,
    attempts: attempts.length,
    asks: attempts.filter((a) => a.outcome === 'completed' && ASK_QUEST_IDS.has(a.questId)).length,
    honestDays: new Set(weather.map((w) => w.day)).size,
    learned: attempts.filter((a) => a.helpfulness !== 'unanswered').length,
    hardDaysShownUp: new Set(attempts.filter((a) => hardDays.has(a.day)).map((a) => a.day)).size,
  };
}

export function metricValue(m: ProgressMetrics, key: Milestone['metric']): number {
  switch (key) {
    case 'stars':
      return m.stars;
    case 'attempts':
      return m.attempts;
    case 'asks':
      return m.asks;
    case 'honest-days':
      return m.honestDays;
    case 'learned':
      return m.learned;
    case 'hard-days-shown-up':
      return m.hardDaysShownUp;
  }
}

/** Milestones newly reached that have not yet been granted. */
export function newlyReached(metrics: ProgressMetrics, unlocks: Unlock[]): Milestone[] {
  const granted = new Set(unlocks.map((u) => u.id));
  return MILESTONES.filter((ms) => !granted.has(ms.id) && metricValue(metrics, ms.metric) >= ms.threshold);
}

/**
 * The constellation. Every check-in adds one permanent star at a stable position, so the
 * sky a mother sees today always contains yesterday's sky.
 */
export interface Star {
  x: number;
  y: number;
  r: number;
}

export function constellation(starCount: number): Star[] {
  const stars: Star[] = [];
  // A golden-angle spiral. Every position depends only on that star's own index, so
  // adding tonight's star never moves any of the ones already there.
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < starCount; i++) {
    const radius = 6 + (42 * Math.sqrt(i)) / Math.sqrt(i + 60);
    const angle = i * golden;
    stars.push({
      x: 50 + radius * Math.cos(angle),
      y: 50 + radius * Math.sin(angle) * 0.62,
      r: i % 5 === 0 ? 1.3 : 0.9,
    });
  }
  return stars;
}
