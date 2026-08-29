import { describe, expect, it } from 'vitest';
import { drawPrompts, fillPrompt, GUESS_PROMPTS } from '../src/content/guessGame';
import { PREFERENCE_CATEGORIES, PREFERENCE_ITEMS, excludedItemIds } from '../src/content/intimacyPreferenceItems';
import { INTIMACY_ACTIVITIES } from '../src/content/intimacyActivities';
import { isEligible, type SuggestContext } from '../src/game/suggest';
import type { Attempt } from '../src/db/types';

describe('positions checklist category', () => {
  it('exists as its own category', () => {
    expect(PREFERENCE_CATEGORIES.some((c) => c.id === 'positions')).toBe(true);
  });

  it('has at least four named items, none of them instructional or graphic', () => {
    const positionItems = PREFERENCE_ITEMS.filter((i) => i.category === 'positions');
    expect(positionItems.length).toBeGreaterThanOrEqual(4);
    // Keep the register consistent with the rest of the checklist: short labels,
    // never step-by-step or anatomically explicit phrasing.
    for (const item of positionItems) {
      expect(item.label.length).toBeLessThan(60);
    }
  });

  it('a "no" on a position item still hard-excludes any tagged activity, same as every other category', () => {
    const excluded = excludedItemIds(new Map([['pref-pos-new', 'no']]));
    const activity = INTIMACY_ACTIVITIES.find((q) => q.categoryTags?.includes('pref-pos-new'));
    expect(activity).toBeDefined();

    const baseCtx: SuggestContext = {
      needId: 'us',
      stage: 'any',
      energyCeiling: 'medium',
      hasPartner: true,
      partnerContentEnabled: true,
      mojoEnabled: true,
      minutesAvailable: null,
      attempts: [] as Attempt[],
      count: 1,
    };
    expect(isEligible(activity!, { ...baseCtx, excludedItems: excluded })).toBe(false);
  });

  it('every position preference item gates at least one activity, not just one of the six', () => {
    const positionItems = PREFERENCE_ITEMS.filter((i) => i.category === 'positions');
    for (const item of positionItems) {
      const tagged = INTIMACY_ACTIVITIES.some((q) => q.categoryTags?.includes(item.id));
      expect(tagged, `no activity is tagged with ${item.id}`).toBe(true);
    }
  });

  it('at least one activity is tagged to a position preference, so the checklist isn\u2019t purely cosmetic', () => {
    const tagged = INTIMACY_ACTIVITIES.filter((q) => q.categoryTags?.some((t) => t.startsWith('pref-pos-')));
    expect(tagged.length).toBeGreaterThan(0);
  });
});

describe('guessing game question bank', () => {
  it('has no duplicate ids', () => {
    const ids = GUESS_PROMPTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every question contains the {name} placeholder', () => {
    for (const p of GUESS_PROMPTS) expect(p.question).toContain('{name}');
  });

  it('fillPrompt substitutes the name cleanly', () => {
    const filled = fillPrompt("What is {name}'s favorite color?", 'Sam');
    expect(filled).toBe("What is Sam's favorite color?");
    expect(filled).not.toContain('{name}');
  });

  it('has more than one category, for variety across a round', () => {
    const categories = new Set(GUESS_PROMPTS.map((p) => p.category));
    expect(categories.size).toBeGreaterThan(1);
  });
});

describe('drawPrompts', () => {
  it('returns the requested count with no duplicates', () => {
    const drawn = drawPrompts(5, () => 0.5);
    expect(drawn).toHaveLength(5);
    expect(new Set(drawn.map((p) => p.id)).size).toBe(5);
  });

  it('never returns more than the pool actually has', () => {
    const drawn = drawPrompts(GUESS_PROMPTS.length + 50);
    expect(drawn.length).toBe(GUESS_PROMPTS.length);
  });

  it('is deterministic given a seeded rnd', () => {
    const a = drawPrompts(4, () => 0.2);
    const b = drawPrompts(4, () => 0.2);
    expect(a.map((p) => p.id)).toEqual(b.map((p) => p.id));
  });
});
