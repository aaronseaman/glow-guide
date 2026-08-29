/**
 * The preference checklist behind Sexy Time. Same shape and spirit as the "yes / no /
 * maybe" lists used in real couples' sex therapy: short, plain, category-level items —
 * never graphic, never narrative. The point is to make boundaries easy to state once
 * and have respected automatically, not to catalogue anything.
 *
 * Hard rules, enforced in game/suggest.ts and covered by tests:
 *   - A "no" on any category permanently removes every activity tagged with it. It is
 *     never re-asked, never softened, never treated as negotiable by the app.
 *   - A "maybe" or past "curious" answer is never treated as standing consent. It only
 *     ever affects what gets *suggested*, never what happens — the people in the room
 *     decide that, every time, in the moment.
 *   - Nothing here is required. Skipping the whole quiz just means Sexy Time offers
 *     from the "curious" pool by default until preferences are set.
 */

export type PreferenceValue = 'yes' | 'curious' | 'maybe' | 'no' | 'skip';

export interface PreferenceCategory {
  id: string;
  label: string;
}

export const PREFERENCE_CATEGORIES: PreferenceCategory[] = [
  { id: 'sensory', label: 'Touch & sensation' },
  { id: 'power', label: 'Leading & following' },
  { id: 'roleplay', label: 'Roleplay & pretend' },
  { id: 'toys', label: 'Toys' },
  { id: 'positions', label: 'Positions' },
  { id: 'setting', label: 'Where & when' },
  { id: 'talk', label: 'Words & communication' },
];

export interface PreferenceItem {
  id: string;
  category: string;
  label: string;
  /** One short clause of context, never a scene description. */
  hint?: string;
}

export const PREFERENCE_ITEMS: PreferenceItem[] = [
  // ---------- sensory ----------
  { id: 'pref-massage', category: 'sensory', label: 'Massage or extended touch' },
  { id: 'pref-temperature', category: 'sensory', label: 'Temperature play', hint: 'ice, warm oil, that kind of thing' },
  { id: 'pref-blindfold', category: 'sensory', label: 'Blindfolds' },
  { id: 'pref-light-restraint', category: 'sensory', label: 'Soft restraint', hint: 'scarves, cuffs — easy to get out of' },
  { id: 'pref-scratching', category: 'sensory', label: 'Scratching or light marking' },
  { id: 'pref-oral-giving', category: 'sensory', label: 'Giving oral' },
  { id: 'pref-oral-receiving', category: 'sensory', label: 'Receiving oral' },
  { id: 'pref-anal', category: 'sensory', label: 'Anal play' },
  { id: 'pref-hair-pulling', category: 'sensory', label: 'Hair pulling', hint: 'gentle, nothing sudden' },
  { id: 'pref-massage-oil', category: 'sensory', label: 'Massage oils or lotion' },
  { id: 'pref-shower-together', category: 'sensory', label: 'Showering or bathing together' },
  { id: 'pref-slow-undressing', category: 'sensory', label: 'Slow, unhurried undressing' },

  // ---------- power ----------
  { id: 'pref-lead', category: 'power', label: 'Taking the lead' },
  { id: 'pref-follow', category: 'power', label: 'Being led' },
  { id: 'pref-teasing', category: 'power', label: 'Teasing & anticipation' },
  { id: 'pref-giving-instructions', category: 'power', label: 'Giving instructions out loud' },
  { id: 'pref-following-instructions', category: 'power', label: 'Being told exactly what to do' },

  // ---------- roleplay ----------
  { id: 'pref-strangers', category: 'roleplay', label: 'Pretending to just meet' },
  { id: 'pref-costume', category: 'roleplay', label: 'Costumes or dress-up' },
  { id: 'pref-scenario', category: 'roleplay', label: 'Light scripted scenarios' },
  { id: 'pref-flirty-texting', category: 'roleplay', label: 'Flirty texting beforehand' },

  // ---------- toys ----------
  { id: 'pref-toys-general', category: 'toys', label: 'Toys, in general' },
  { id: 'pref-toys-shared', category: 'toys', label: 'Toys used on each other' },
  { id: 'pref-toys-new', category: 'toys', label: 'Trying a toy neither of you has used' },

  // ---------- positions ----------
  { id: 'pref-pos-face-to-face', category: 'positions', label: 'Face to face' },
  { id: 'pref-pos-from-behind', category: 'positions', label: 'From behind' },
  { id: 'pref-pos-on-top', category: 'positions', label: 'On top' },
  { id: 'pref-pos-seated', category: 'positions', label: 'Seated or standing' },
  { id: 'pref-pos-side-by-side', category: 'positions', label: 'Side by side' },
  { id: 'pref-pos-new', category: 'positions', label: 'Trying something neither of you has before' },

  // ---------- setting ----------
  { id: 'pref-spontaneous', category: 'setting', label: 'Spontaneous, no planning' },
  { id: 'pref-planned', category: 'setting', label: 'Planned in advance' },
  { id: 'pref-semi-public', category: 'setting', label: 'Somewhere with a little risk of being seen', hint: 'a locked car, a balcony — nothing that could actually get you caught' },
  { id: 'pref-daytime', category: 'setting', label: 'Daytime' },
  { id: 'pref-candles-music', category: 'setting', label: 'Candles, music, setting a mood on purpose' },
  { id: 'pref-somewhere-new', category: 'setting', label: 'Somewhere in the house you don\u2019t usually' },

  // ---------- talk ----------
  { id: 'pref-dirty-talk', category: 'talk', label: 'Talking during' },
  { id: 'pref-praise', category: 'talk', label: 'Being told what you are doing right' },
  { id: 'pref-checking-in', category: 'talk', label: 'Being asked how something feels, mid-activity' },
  { id: 'pref-aftercare-talk', category: 'talk', label: 'Talking afterward, staying close' },
];

export const PREFERENCE_ITEMS_BY_CATEGORY: Record<string, PreferenceItem[]> = Object.fromEntries(
  PREFERENCE_CATEGORIES.map((c) => [c.id, PREFERENCE_ITEMS.filter((i) => i.category === c.id)]),
);

/** Item ids marked "no" — the suggestion engine hard-excludes any quest tagged with one of these. */
export function excludedItemIds(answers: Map<string, PreferenceValue>): Set<string> {
  const excluded = new Set<string>();
  for (const [id, value] of answers) {
    if (value === 'no') excluded.add(id);
  }
  return excluded;
}

/** Item ids marked yes/curious — used to bias suggestions toward what she's opted into. */
export function interestedItemIds(answers: Map<string, PreferenceValue>): Set<string> {
  const interested = new Set<string>();
  for (const [id, value] of answers) {
    if (value === 'yes' || value === 'curious') interested.add(id);
  }
  return interested;
}
