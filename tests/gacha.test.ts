import { describe, expect, it } from 'vitest';
import {
  DUPLICATE_REFUND,
  nextPullsSinceEpic,
  PITY_THRESHOLD,
  pickCard,
  pickRarity,
  pull,
  PULL_COST,
  RARITY_WEIGHTS,
} from '../src/game/gacha';
import { CARD_POOL, CARDS_BY_RARITY } from '../src/content/cardPool';
import type { Rarity } from '../src/db/types';

const RARITIES: Rarity[] = ['common', 'rare', 'epic', 'legendary'];

describe('rarity weights', () => {
  it('sum to exactly 100', () => {
    const total = RARITIES.reduce((sum, r) => sum + RARITY_WEIGHTS[r], 0);
    expect(total).toBe(100);
  });

  it('every weight is positive — nothing has a zero chance', () => {
    for (const r of RARITIES) expect(RARITY_WEIGHTS[r]).toBeGreaterThan(0);
  });

  it('legendary is the rarest tier', () => {
    expect(RARITY_WEIGHTS.legendary).toBeLessThan(RARITY_WEIGHTS.epic);
    expect(RARITY_WEIGHTS.epic).toBeLessThan(RARITY_WEIGHTS.rare);
    expect(RARITY_WEIGHTS.rare).toBeLessThan(RARITY_WEIGHTS.common);
  });
});

describe('pickRarity — normal rolls', () => {
  it('a roll of 0 always lands on the first tier (common)', () => {
    expect(pickRarity(0, () => 0)).toBe('common');
  });

  it('a roll just under 1 always lands on the last tier (legendary)', () => {
    expect(pickRarity(0, () => 0.9999)).toBe('legendary');
  });

  it('produces every rarity across a large sample at the expected rough proportions', () => {
    const counts: Record<Rarity, number> = { common: 0, rare: 0, epic: 0, legendary: 0 };
    const N = 20_000;
    let seed = 1;
    const rnd = () => {
      // Deterministic PRNG so the test is reproducible, not flaky.
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    for (let i = 0; i < N; i++) counts[pickRarity(0, rnd)] += 1;

    // Loose tolerance — this checks the weighting is roughly right, not exact.
    expect(counts.common / N).toBeGreaterThan(0.5);
    expect(counts.legendary / N).toBeLessThan(0.05);
    expect(counts.legendary).toBeGreaterThan(0); // must be reachable at all
  });
});

describe('pity counter', () => {
  it('does not force anything below the threshold', () => {
    for (let i = 0; i < PITY_THRESHOLD; i++) {
      // Even a roll that would normally be common must still be able to land as common
      // below the threshold — the pity floor must not kick in early.
      expect(pickRarity(i, () => 0)).toBe('common');
    }
  });

  it('forces at least epic once the threshold is reached', () => {
    for (const roll of [0, 0.3, 0.5, 0.7, 0.999]) {
      const r = pickRarity(PITY_THRESHOLD, () => roll);
      expect(['epic', 'legendary']).toContain(r);
    }
  });

  it('still forces the floor well past the threshold, not just exactly at it', () => {
    const r = pickRarity(PITY_THRESHOLD + 50, () => 0.5);
    expect(['epic', 'legendary']).toContain(r);
  });

  it('resets to zero on an epic pull and on a legendary pull, but not on common/rare', () => {
    expect(nextPullsSinceEpic(5, 'epic')).toBe(0);
    expect(nextPullsSinceEpic(5, 'legendary')).toBe(0);
    expect(nextPullsSinceEpic(5, 'common')).toBe(6);
    expect(nextPullsSinceEpic(5, 'rare')).toBe(6);
  });
});

describe('pickCard', () => {
  it('only ever returns a card from the requested rarity tier', () => {
    for (const rarity of RARITIES) {
      const card = pickCard(rarity, new Set());
      expect(card.rarity).toBe(rarity);
    }
  });

  it('prefers a card not yet owned when one is available in the tier', () => {
    const pool = CARDS_BY_RARITY.common;
    expect(pool.length).toBeGreaterThan(1);
    const owned = new Set(pool.slice(0, pool.length - 1).map((c) => c.id));
    const card = pickCard('common', owned, () => 0);
    expect(owned.has(card.id)).toBe(false);
  });

  it('still returns a card, never nothing, when every card in the tier is already owned', () => {
    const pool = CARDS_BY_RARITY.legendary;
    const owned = new Set(pool.map((c) => c.id));
    const card = pickCard('legendary', owned, () => 0);
    expect(card).toBeDefined();
    expect(card.rarity).toBe('legendary');
  });
});

describe('pull()', () => {
  it('reports pityTriggered accurately', () => {
    const below = pull(PITY_THRESHOLD - 1, new Set(), () => 0);
    const at = pull(PITY_THRESHOLD, new Set(), () => 0.5);
    expect(below.pityTriggered).toBe(false);
    expect(at.pityTriggered).toBe(true);
  });

  it('correctly flags a duplicate versus a new card', () => {
    const card = CARD_POOL.find((c) => c.rarity === 'common')!;
    const alreadyOwned = new Set([card.id]);
    // Force the roll onto exactly this card's rarity and, since it's the only
    // "unowned" fallback path, verify duplicate detection directly via pickCard.
    const picked = pickCard('common', alreadyOwned, () => 0);
    const result = pull(0, alreadyOwned, () => 0);
    expect(result.card.rarity).toBe('common');
    // wasDuplicate must match whether the id picked was in the owned set.
    expect(result.wasDuplicate).toBe(alreadyOwned.has(result.card.id));
    expect(picked).toBeDefined();
  });
});

describe('economy shape', () => {
  it('costs gems only, never a mix that could include real currency by accident', () => {
    expect(Object.keys(PULL_COST)).toEqual(['gems']);
    expect(PULL_COST.gems).toBeGreaterThan(0);
  });

  it('every rarity has a positive duplicate refund — a pull is never worth zero', () => {
    for (const r of RARITIES) expect(DUPLICATE_REFUND[r]).toBeGreaterThan(0);
  });

  it('refund scales up with rarity, so a duplicate legendary still feels significant', () => {
    expect(DUPLICATE_REFUND.legendary).toBeGreaterThan(DUPLICATE_REFUND.epic);
    expect(DUPLICATE_REFUND.epic).toBeGreaterThan(DUPLICATE_REFUND.rare);
    expect(DUPLICATE_REFUND.rare).toBeGreaterThan(DUPLICATE_REFUND.common);
  });
});

describe('card pool integrity', () => {
  it('has no duplicate card ids', () => {
    const ids = CARD_POOL.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has at least one card in every rarity tier', () => {
    for (const r of RARITIES) expect(CARDS_BY_RARITY[r].length).toBeGreaterThan(0);
  });

  it('every card references a family slot', () => {
    const validSlots = new Set(['mother', 'partner', 'shared', 'family']);
    for (const c of CARD_POOL) expect(validSlots.has(c.familySlot)).toBe(true);
  });
});
