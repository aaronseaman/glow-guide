import { describe, expect, it } from 'vitest';
import { INTIMACY_ACTIVITIES } from '../src/content/intimacyActivities';
import {
  excludedItemIds,
  interestedItemIds,
  PREFERENCE_ITEMS,
  type PreferenceValue,
} from '../src/content/intimacyPreferenceItems';
import { WATCH_FOR_ITEMS } from '../src/content/watchFor';
import { CHILD_TIMELINE, windowsForMonths } from '../src/content/childTimeline';
import { isEligible, suggestQuests, type SuggestContext } from '../src/game/suggest';
import type { Attempt } from '../src/db/types';

const baseCtx: SuggestContext = {
  needId: 'us',
  stage: 'any',
  energyCeiling: 'medium',
  hasPartner: true,
  partnerContentEnabled: true,
  mojoEnabled: true,
  minutesAvailable: null,
  attempts: [] as Attempt[],
  count: 50,
};

const answers = (pairs: [string, PreferenceValue][]) => new Map(pairs);

describe('preference checklist — hard exclusion', () => {
  it('has no duplicate item ids', () => {
    const ids = PREFERENCE_ITEMS.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('turns a "no" answer into an excluded item id, and nothing else', () => {
    const excluded = excludedItemIds(answers([['pref-anal', 'no'], ['pref-massage', 'yes']]));
    expect(excluded.has('pref-anal')).toBe(true);
    expect(excluded.has('pref-massage')).toBe(false);
  });

  it('removes every activity tagged with an excluded item from suggestions', () => {
    const excludedItems = excludedItemIds(answers([['pref-anal', 'no']]));
    const activity = INTIMACY_ACTIVITIES.find((q) => q.categoryTags?.includes('pref-anal'));
    expect(activity).toBeDefined();
    expect(isEligible(activity!, { ...baseCtx, excludedItems })).toBe(false);

    const out = suggestQuests({ ...baseCtx, excludedItems, owned: new Set(INTIMACY_ACTIVITIES.map((q) => q.id)) });
    expect(out.some((q) => q.categoryTags?.includes('pref-anal'))).toBe(false);
  });

  it('never re-includes an excluded item even when the exclusion set is otherwise empty for other categories', () => {
    // "give me something easier" re-draws with a different `exclude` set (already-seen
    // quest ids), but excludedItems must stay in force across every re-draw.
    const excludedItems = excludedItemIds(answers([['pref-anal', 'no']]));
    const firstDraw = suggestQuests({ ...baseCtx, excludedItems, owned: new Set(INTIMACY_ACTIVITIES.map((q) => q.id)), count: 1 });
    const secondDraw = suggestQuests({
      ...baseCtx,
      excludedItems,
      owned: new Set(INTIMACY_ACTIVITIES.map((q) => q.id)),
      exclude: new Set(firstDraw.map((q) => q.id)),
      count: 50,
    });
    expect([...firstDraw, ...secondDraw].some((q) => q.categoryTags?.includes('pref-anal'))).toBe(false);
  });

  it('treats "maybe" and "curious" as suggestion bias only, never as exclusion', () => {
    const excluded = excludedItemIds(answers([['pref-toys-general', 'maybe'], ['pref-costume', 'curious']]));
    expect(excluded.size).toBe(0);
  });

  it('builds an interest set from yes and curious answers only', () => {
    const interested = interestedItemIds(
      answers([['pref-massage', 'yes'], ['pref-costume', 'curious'], ['pref-anal', 'no'], ['pref-toys-general', 'maybe']]),
    );
    expect(interested.has('pref-massage')).toBe(true);
    expect(interested.has('pref-costume')).toBe(true);
    expect(interested.has('pref-anal')).toBe(false);
    expect(interested.has('pref-toys-general')).toBe(false);
  });
});

describe('Sexy Time module gating', () => {
  it('hides every intimacy activity when the module is off, same as the rest of mojo', () => {
    const off = suggestQuests({ ...baseCtx, mojoEnabled: false, owned: new Set(INTIMACY_ACTIVITIES.map((q) => q.id)) });
    expect(off.some((q) => INTIMACY_ACTIVITIES.some((a) => a.id === q.id))).toBe(false);
  });

  it('keeps every Sexy Time activity behind requiresOptIn: mojo, same as the rest of the module', () => {
    for (const q of INTIMACY_ACTIVITIES) expect(q.requiresOptIn).toBe('mojo');
  });

  it('never rewards intercourse, orgasm or frequency, same as the rest of mojo', () => {
    const forbidden = /\b(intercourse|orgasm|climax|how often|frequency|times a week)\b/i;
    for (const q of INTIMACY_ACTIVITIES) {
      expect(forbidden.test(`${q.title} ${q.description}`)).toBe(false);
    }
  });
});

describe('coin/gem unlock gating', () => {
  it('hides unlock-gated activities from suggestions until owned', () => {
    const gated = INTIMACY_ACTIVITIES.find((q) => q.unlockCost);
    expect(gated).toBeDefined();

    const locked = suggestQuests({ ...baseCtx, owned: new Set() });
    expect(locked.some((q) => q.id === gated!.id)).toBe(false);

    const unlocked = suggestQuests({ ...baseCtx, owned: new Set([gated!.id]) });
    expect(unlocked.some((q) => q.id === gated!.id)).toBe(true);
  });

  it('never gates anything behind real money — every unlockCost is coins and/or gems only', () => {
    for (const q of INTIMACY_ACTIVITIES) {
      if (!q.unlockCost) continue;
      expect(Object.keys(q.unlockCost).every((k) => k === 'coins' || k === 'gems')).toBe(true);
    }
  });
});

describe('Watch For (condensed Four Horsemen)', () => {
  it('has exactly four items, one per horseman', () => {
    expect(WATCH_FOR_ITEMS).toHaveLength(4);
  });

  it('is entirely self-facing: every self-check question is about the reader, not a partner', () => {
    for (const item of WATCH_FOR_ITEMS) {
      expect(/\byou\b|\bi\b|\bmy\b|\bme\b|\bam i\b/i.test(item.selfCheck)).toBe(true);
      expect(/\bthey are\b|\byour partner is\b|\bhe is\b|\bshe is\b/i.test(item.selfCheck)).toBe(false);
    }
  });
});

describe('child timeline extension to age six', () => {
  it('covers windows out to 72 months', () => {
    expect(Math.max(...CHILD_TIMELINE.map((w) => w.toMonths))).toBeGreaterThanOrEqual(72);
  });

  it('returns at least one window for a five-year-old', () => {
    expect(windowsForMonths(60).length).toBeGreaterThan(0);
  });

  it('still returns the original infant windows unchanged', () => {
    expect(windowsForMonths(1).length).toBeGreaterThan(0);
  });
});
