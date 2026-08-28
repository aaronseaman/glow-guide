import type { NeedId } from '../db/types';

/**
 * How the mother wants to be cared for. Set during onboarding or in Settings, and
 * used to shape tone and quest weighting — never to score her.
 */
export interface CarePreference {
  id: string;
  question: string;
  options: { id: string; label: string; effect: string }[];
}

export const CARE_PREFERENCES: CarePreference[] = [
  {
    id: 'tone',
    question: 'When things are hard, what helps more?',
    options: [
      { id: 'warm', label: 'Softness', effect: 'gentler wording, fewer suggestions' },
      { id: 'plain', label: 'Straight talk', effect: 'shorter lines, fewer cushions' },
      { id: 'practical', label: 'Something to do', effect: 'leads with a concrete next step' },
    ],
  },
  {
    id: 'pace',
    question: 'How much should I offer at once?',
    options: [
      { id: 'one', label: 'One thing', effect: 'a single quest per need' },
      { id: 'few', label: 'A small choice', effect: 'two or three quests per need' },
    ],
  },
  {
    id: 'focus',
    question: 'What gets forgotten most in your day?',
    options: [
      { id: 'me', label: 'Me' },
      { id: 'body', label: 'My body' },
      { id: 'mind', label: 'My head' },
      { id: 'village', label: 'Other people' },
    ].map((o) => ({ ...o, effect: 'weighted slightly higher in suggestions' })),
  },
];

export type Tone = 'warm' | 'plain' | 'practical';
export type Pace = 'one' | 'few';

export interface CareProfile {
  tone: Tone;
  pace: Pace;
  focus: NeedId;
}

export const DEFAULT_CARE: CareProfile = { tone: 'warm', pace: 'few', focus: 'me' };

export function suggestionCount(pace: Pace): number {
  return pace === 'one' ? 1 : 3;
}
