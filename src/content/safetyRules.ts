import type { SafetyLevel, Settings } from '../db/types';

/* ------------------------------------------------------------------ *
 * Screening instruments
 * ------------------------------------------------------------------ */

export interface ScreeningQuestion {
  id: string;
  text: string;
  options: { label: string; value: number }[];
}

const PHQ_OPTIONS = [
  { label: 'Not at all', value: 0 },
  { label: 'Several days', value: 1 },
  { label: 'More than half the days', value: 2 },
  { label: 'Nearly every day', value: 3 },
];

/** PHQ-2: the two-item gate. A score of 3 or more opens the full PHQ-9. */
export const PHQ2: ScreeningQuestion[] = [
  {
    id: 'phq2-1',
    text: 'Over the last two weeks, how often have you had little interest or pleasure in doing things?',
    options: PHQ_OPTIONS,
  },
  {
    id: 'phq2-2',
    text: 'Over the last two weeks, how often have you felt down, depressed or hopeless?',
    options: PHQ_OPTIONS,
  },
];

export const PHQ2_POSITIVE_THRESHOLD = 3;

/** PHQ-9. Item 9 is stored and routed separately from the total score. */
export const PHQ9: ScreeningQuestion[] = [
  ...PHQ2.map((q, i) => ({ ...q, id: `phq9-${i + 1}` })),
  { id: 'phq9-3', text: 'Trouble falling asleep, staying asleep, or sleeping too much?', options: PHQ_OPTIONS },
  { id: 'phq9-4', text: 'Feeling tired or having little energy?', options: PHQ_OPTIONS },
  { id: 'phq9-5', text: 'Poor appetite or overeating?', options: PHQ_OPTIONS },
  {
    id: 'phq9-6',
    text: 'Feeling bad about yourself, or that you are a failure, or that you have let yourself or your family down?',
    options: PHQ_OPTIONS,
  },
  { id: 'phq9-7', text: 'Trouble concentrating on things?', options: PHQ_OPTIONS },
  {
    id: 'phq9-8',
    text: 'Moving or speaking so slowly that other people could have noticed — or the opposite, being restless?',
    options: PHQ_OPTIONS,
  },
  {
    id: 'phq9-9',
    text: 'Thoughts that you would be better off dead, or of hurting yourself in some way?',
    options: PHQ_OPTIONS,
  },
];

export const PHQ9_SELF_HARM_INDEX = 8;

export interface ScreeningResult {
  score: number;
  selfHarmItem: number | null;
  level: SafetyLevel;
  headline: string;
  body: string;
}

/**
 * Severity bands follow the standard PHQ-9 cut points. Item 9 overrides the band:
 * any non-zero answer routes straight to human support, and the top answer to urgent.
 */
export function scorePHQ9(answers: number[]): ScreeningResult {
  const score = answers.reduce((a, b) => a + b, 0);
  const selfHarmItem = answers[PHQ9_SELF_HARM_INDEX] ?? null;

  if (selfHarmItem !== null && selfHarmItem >= 2) {
    return {
      score,
      selfHarmItem,
      level: 'urgent',
      headline: 'Let’s get you to a person right now.',
      body: 'What you answered is something to talk about with someone today, not on your own.',
    };
  }
  if (selfHarmItem !== null && selfHarmItem >= 1) {
    return {
      score,
      selfHarmItem,
      level: 'human-support',
      headline: 'This part needs a person, not an app.',
      body: 'Thoughts like these are more common after birth than most people are told. They are also treatable, and telling someone is the step that changes them.',
    };
  }
  if (score >= 20) {
    return {
      score,
      selfHarmItem,
      level: 'human-support',
      headline: 'This is a lot to be carrying.',
      body: 'Your answers are in a range where support from a clinician tends to make a real difference.',
    };
  }
  if (score >= 15) {
    return {
      score,
      selfHarmItem,
      level: 'elevated-concern',
      headline: 'Worth speaking to someone soon.',
      body: 'Your answers point to more than a hard week. A GP, midwife or health visitor is the right next step.',
    };
  }
  if (score >= 10) {
    return {
      score,
      selfHarmItem,
      level: 'check-in-recommended',
      headline: 'Worth a check-in.',
      body: 'This is around the level where people usually find it useful to mention it at their next appointment.',
    };
  }
  if (score >= 5) {
    return {
      score,
      selfHarmItem,
      level: 'watch',
      headline: 'Noted.',
      body: 'Nothing here is alarming. I’ll keep it in mind and ask again in a couple of weeks.',
    };
  }
  return {
    score,
    selfHarmItem,
    level: 'normal',
    headline: 'Thanks for answering.',
    body: 'Nothing in this needs action today.',
  };
}

export function scorePHQ2(answers: number[]): { score: number; positive: boolean } {
  const score = answers.reduce((a, b) => a + b, 0);
  return { score, positive: score >= PHQ2_POSITIVE_THRESHOLD };
}

/* ------------------------------------------------------------------ *
 * Free-text and behavioural signals
 * ------------------------------------------------------------------ */

export interface SafetySignal {
  id: string;
  /** Matched against notes the mother writes, case-insensitively. */
  patterns: RegExp[];
  level: SafetyLevel;
  reason: string;
}

export const SAFETY_SIGNALS: SafetySignal[] = [
  {
    id: 'self-harm-intent',
    patterns: [
      /\bkill (myself|me)\b/i,
      /\bend (it|my life)\b/i,
      /\bdon'?t want to (be here|live|wake up)\b/i,
      /\bbetter off without me\b/i,
      /\bsuicid/i,
      /\bhurt myself\b/i,
    ],
    level: 'urgent',
    reason: 'thoughts of not being here',
  },
  {
    id: 'harm-to-baby',
    patterns: [/\bhurt (the|my) (baby|him|her|them)\b/i, /\bshake (the|my) baby\b/i, /\bdrop(ping)? (him|her|them)\b/i],
    level: 'urgent',
    reason: 'intrusive thoughts about the baby',
  },
  {
    id: 'psychosis-flags',
    patterns: [/\bvoices\b/i, /\bnot real\b/i, /\bhaven'?t slept (in|for) (two|three|3|2) (days|nights)\b/i],
    level: 'human-support',
    reason: 'signs that need same-day assessment',
  },
  {
    id: 'partner-fear',
    patterns: [/\bafraid of (him|her|them|my partner)\b/i, /\bhe (hits|hit|hurts|hurt) me\b/i, /\bnot safe at home\b/i, /\bwon'?t let me\b/i],
    level: 'human-support',
    reason: 'safety at home',
  },
];

export interface ScannedSignal {
  id: string;
  level: SafetyLevel;
  reason: string;
}

export function scanText(text: string): ScannedSignal | null {
  for (const sig of SAFETY_SIGNALS) {
    if (sig.patterns.some((p) => p.test(text))) {
      return { id: sig.id, level: sig.level, reason: sig.reason };
    }
  }
  return null;
}

/* ------------------------------------------------------------------ *
 * Crisis resources
 * ------------------------------------------------------------------ */

export interface CrisisResource {
  name: string;
  detail: string;
  /** tel: or sms: URI, or null for text-only guidance. */
  action: string | null;
  actionLabel?: string;
}

const RESOURCES: Record<Settings['region'], CrisisResource[]> = {
  us: [
    { name: '988 Suicide & Crisis Lifeline', detail: 'Call or text, any hour.', action: 'tel:988', actionLabel: 'Call 988' },
    { name: 'Postpartum Support International', detail: 'Call or text 1-800-944-4773.', action: 'tel:18009444773', actionLabel: 'Call PSI' },
    { name: 'Emergency services', detail: 'If you are in immediate danger.', action: 'tel:911', actionLabel: 'Call 911' },
  ],
  uk: [
    { name: 'Samaritans', detail: 'Free, any hour, from any phone.', action: 'tel:116123', actionLabel: 'Call 116 123' },
    { name: 'NHS 111', detail: 'Urgent mental health help, option 2.', action: 'tel:111', actionLabel: 'Call 111' },
    { name: 'Emergency services', detail: 'If you are in immediate danger.', action: 'tel:999', actionLabel: 'Call 999' },
  ],
  ca: [
    { name: '9-8-8 Suicide Crisis Helpline', detail: 'Call or text, any hour.', action: 'tel:988', actionLabel: 'Call 988' },
    { name: 'Emergency services', detail: 'If you are in immediate danger.', action: 'tel:911', actionLabel: 'Call 911' },
  ],
  au: [
    { name: 'Lifeline', detail: 'Call 13 11 14, any hour.', action: 'tel:131114', actionLabel: 'Call Lifeline' },
    { name: 'PANDA', detail: 'Perinatal anxiety and depression helpline.', action: 'tel:1300726306', actionLabel: 'Call PANDA' },
    { name: 'Emergency services', detail: 'If you are in immediate danger.', action: 'tel:000', actionLabel: 'Call 000' },
  ],
  nz: [
    { name: '1737 Need to talk?', detail: 'Call or text 1737, any hour.', action: 'tel:1737', actionLabel: 'Call 1737' },
    { name: 'Emergency services', detail: 'If you are in immediate danger.', action: 'tel:111', actionLabel: 'Call 111' },
  ],
  ie: [
    { name: 'Samaritans Ireland', detail: 'Free, any hour.', action: 'tel:116123', actionLabel: 'Call 116 123' },
    { name: 'Emergency services', detail: 'If you are in immediate danger.', action: 'tel:112', actionLabel: 'Call 112' },
  ],
  other: [
    {
      name: 'Your local emergency number',
      detail: 'If you are in immediate danger, call the emergency number where you are.',
      action: null,
    },
    {
      name: 'Findahelpline.com',
      detail: 'Lists free crisis lines by country. Search for it in your browser.',
      action: null,
    },
  ],
};

export function crisisResources(region: Settings['region']): CrisisResource[] {
  return RESOURCES[region] ?? RESOURCES.other;
}

/** Shown when partner safety is the concern, deliberately without alarming language. */
export const PARTNER_SUPPORT_NOTE =
  'If home does not feel safe, you can talk to a midwife, health visitor, GP or a domestic abuse line in confidence. You do not need proof, and you do not need to have decided anything.';
