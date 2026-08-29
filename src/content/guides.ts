import type { GuideId } from '../db/types';

export interface Guide {
  id: GuideId;
  name: string;
  species: string;
  tagline: string;
  /** Three lines shown on the selection board. */
  blurb: string[];
  /** Drives the guide's ambient theme on the home world. */
  accent: string;
  /** Asset id prefix. Art files live at /art/guides/<id>/... — see ART_ASSET_MANIFEST.md */
  artId: string;
}

export const GUIDES: Guide[] = [
  {
    id: 'maple',
    name: 'Maple',
    species: 'moss-cloaked hedgehog',
    tagline: 'your gentle guide',
    blurb: ['Warm, present,', 'and always', 'growing with you.'],
    accent: '#6FA85B',
    artId: 'guide-maple',
  },
  {
    id: 'clover',
    name: 'Clover',
    species: 'meadow rabbit',
    tagline: 'your steady guide',
    blurb: ['Quick to notice', 'the small good thing', 'you walked past.'],
    accent: '#F4879D',
    artId: 'guide-clover',
  },
  {
    id: 'juniper',
    name: 'Juniper',
    species: 'ember fox',
    tagline: 'your honest guide',
    blurb: ['Says the true thing', 'kindly, then', 'sits with you anyway.'],
    accent: '#E08A4A',
    artId: 'guide-juniper',
  },
  {
    id: 'moss',
    name: 'Moss',
    species: 'lantern bear',
    tagline: 'your patient guide',
    blurb: ['Slow, solid,', 'and completely', 'unhurried by you.'],
    accent: '#8B6B4A',
    artId: 'guide-moss',
  },
  {
    id: 'sora',
    name: 'Sora',
    species: 'night owl',
    tagline: 'your quiet guide',
    blurb: ['Keeps you company', 'at 3am without', 'making it a thing.'],
    accent: '#7355C7',
    artId: 'guide-sora',
  },
];

export const GUIDES_BY_ID: Record<GuideId, Guide> = Object.fromEntries(
  GUIDES.map((g) => [g.id, g]),
) as Record<GuideId, Guide>;

/**
 * The guide chosen at onboarding is always free — never re-charged for using the one
 * you already have. Switching to a different guide for the first time costs this,
 * once; after that it's owned and free to switch back to forever, same as any other
 * shop unlock. See ownsGuide()/switchGuide() in state/store.ts.
 */
export const GUIDE_UNLOCK_COST = { coins: 150 };

/** Every line a guide can say, keyed by moment. Flavour differs; meaning never does. */
export type DialogueKey =
  | 'greeting-first'
  | 'greeting-morning'
  | 'greeting-afternoon'
  | 'greeting-night'
  | 'greeting-return-after-gap'
  | 'need-prompt'
  | 'quest-offered'
  | 'quest-done'
  | 'quest-skipped'
  | 'nothing-in-me'
  | 'made-it-worse'
  | 'enough-for-today'
  | 'weather-heavy'
  | 'weather-numb'
  | 'weather-bright'
  | 'screening-invite'
  | 'crisis-handoff';

type DialogueBook = Record<DialogueKey, string[]>;

const SHARED: DialogueBook = {
  'greeting-first': ["Hi. I'm here to guide, not to judge."],
  'greeting-morning': ['Hey you. I’m right here.'],
  'greeting-afternoon': ['Still here. However the day has gone.'],
  'greeting-night': ['Late one. That counts as showing up too.'],
  'greeting-return-after-gap': ['You came back. Nothing was lost while you were gone.'],
  'need-prompt': ['What needs tending today?'],
  'quest-offered': ['Pick one, or none. Both are allowed.'],
  'quest-done': ['You did that. It’s written down now.'],
  'quest-skipped': ['Noted, not counted against you.'],
  'nothing-in-me': ['Okay. Then today’s quest is not doing a quest.'],
  'made-it-worse': ['Thank you for telling me. I’ll stop suggesting that one.'],
  'enough-for-today': ['You’ve done enough here today. Go live the rest.'],
  'weather-heavy': ['Heavy is a real forecast. It doesn’t need fixing right now.'],
  'weather-numb': ['Flat is information, not failure.'],
  'weather-bright': ['Good. I’m glad. It doesn’t have to last to be real.'],
  'screening-invite': ['A few set questions, whenever you’re ready. They’re not a test.'],
  'crisis-handoff': ['I’m going to step back now and put you in front of real people.'],
};

/** Per-guide overrides. Anything absent falls back to SHARED. */
const FLAVOUR: Record<GuideId, Partial<DialogueBook>> = {
  maple: {
    'greeting-morning': ['Hey you. I’m right here.', 'Morning. The garden waited for you.'],
    'quest-done': ['You did that. Something small just took root.'],
    'weather-heavy': ['Heavy days grow things too. I’ll sit in it with you.'],
  },
  clover: {
    'greeting-morning': ['There you are. Good.', 'Morning. One foot, then the other.'],
    'quest-done': ['That counted. I saw it.'],
    'nothing-in-me': ['Okay. Then today’s quest is not doing a quest. Sit down.'],
  },
  juniper: {
    'greeting-morning': ['You’re up. Rough night or a decent one?'],
    'quest-done': ['Done. Not nothing — done.'],
    'made-it-worse': ['Fair. That was a bad suggestion. I’ll drop it.'],
  },
  moss: {
    'greeting-morning': ['Take your time. I’m not going anywhere.'],
    'quest-done': ['Good. Rest a second before the next thing.'],
    'enough-for-today': ['That’s plenty. Close this and go be in your house.'],
  },
  sora: {
    'greeting-night': ['3am club. I’ll keep the lamp on.'],
    'greeting-morning': ['You made it to morning. That was the whole task.'],
    'weather-numb': ['Flat is information, not failure. We’ll just note it and move on.'],
  },
};

export function say(guideId: GuideId, key: DialogueKey, seed = Date.now()): string {
  const lines = FLAVOUR[guideId]?.[key] ?? SHARED[key];
  return lines[Math.abs(seed) % lines.length];
}
