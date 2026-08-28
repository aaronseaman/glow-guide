import { describe, expect, it } from 'vitest';
import { ALL_QUESTS, isRetired, suggestQuests, WIN_LADDER } from '../src/game/suggest';
import { MOJO_QUESTS } from '../src/content/mojoQuests';
import { RELATIONSHIP_QUESTS } from '../src/content/relationshipQuests';
import { CATALOGUE, CHESTS, openChest } from '../src/game/catalogue';
import { MILESTONES } from '../src/content/milestones';
import type { Attempt } from '../src/db/types';

const ctx = {
  needId: 'me' as const,
  stage: 'any' as const,
  energyCeiling: 'medium' as const,
  hasPartner: true,
  partnerContentEnabled: true,
  mojoEnabled: false,
  minutesAvailable: null,
  attempts: [] as Attempt[],
  count: 3,
  rnd: () => 0.5,
};

const attempt = (over: Partial<Attempt>): Attempt => ({
  at: Date.now(),
  day: '2026-01-01',
  questId: 'x',
  needId: 'me',
  outcome: 'completed',
  helpfulness: 'unanswered',
  minutesOffered: null,
  ...over,
});

describe('dataset integrity', () => {
  it('has no duplicate quest ids', () => {
    const ids = ALL_QUESTS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has no duplicate catalogue or milestone ids', () => {
    expect(new Set(CATALOGUE.map((i) => i.id)).size).toBe(CATALOGUE.length);
    expect(new Set(MILESTONES.map((m) => m.id)).size).toBe(MILESTONES.length);
  });

  it('gives every quest a need, a stage and a non-negative reward', () => {
    for (const q of ALL_QUESTS) {
      expect(q.needTags.length).toBeGreaterThan(0);
      expect(q.stage.length).toBeGreaterThan(0);
      expect(q.reward.coins).toBeGreaterThanOrEqual(0);
      expect(q.minutes).toBeGreaterThan(0);
    }
  });

  it('offers a bottom rung that asks for nothing', () => {
    expect(WIN_LADDER[WIN_LADDER.length - 1].minutes).toBeNull();
  });
});

describe('mojo module rules', () => {
  it('keeps every mojo quest behind the opt-in', () => {
    for (const q of MOJO_QUESTS) expect(q.requiresOptIn).toBe('mojo');
  });

  it('never rewards intercourse, orgasm or frequency', () => {
    const forbidden = /\b(intercourse|orgasm|climax|penetrat|how often|frequency|times a week)\b/i;
    for (const q of MOJO_QUESTS) {
      expect(forbidden.test(`${q.title} ${q.description}`)).toBe(false);
    }
  });

  it('is invisible until switched on', () => {
    const off = suggestQuests({ ...ctx, needId: 'me', mojoEnabled: false, count: 50 });
    expect(off.some((q) => q.kind === 'mojo')).toBe(false);
    const on = suggestQuests({ ...ctx, needId: 'me', mojoEnabled: true, count: 50 });
    expect(on.some((q) => q.kind === 'mojo')).toBe(true);
  });
});

describe('partner safety suppression', () => {
  it('hides every partner quest when partner content is off', () => {
    const out = suggestQuests({ ...ctx, needId: 'us', partnerContentEnabled: false, count: 50 });
    expect(out).toHaveLength(0);
  });

  it('hides partner quests when there is no partner', () => {
    const out = suggestQuests({ ...ctx, needId: 'us', hasPartner: false, count: 50 });
    expect(out).toHaveLength(0);
  });

  it('marks all relationship quests as requiring a partner', () => {
    for (const q of RELATIONSHIP_QUESTS) expect(q.requiresPartner).toBe(true);
  });
});

describe('suggestion engine', () => {
  it('respects the time she says she has', () => {
    const out = suggestQuests({ ...ctx, minutesAvailable: 2, count: 20 });
    for (const q of out) expect(q.minutes).toBeLessThanOrEqual(2);
  });

  it('respects the energy ceiling on hard days', () => {
    const out = suggestQuests({ ...ctx, energyCeiling: 'lowest', count: 20 });
    for (const q of out) expect(q.energy).toBe('lowest');
  });

  it('retires anything she said made it worse', () => {
    const attempts = [attempt({ questId: 'me-three-breaths', helpfulness: 'worse' })];
    expect(isRetired('me-three-breaths', attempts)).toBe(true);
    const out = suggestQuests({ ...ctx, attempts, count: 50 });
    expect(out.some((q) => q.id === 'me-three-breaths')).toBe(false);
  });

  it('never returns more than asked for', () => {
    expect(suggestQuests({ ...ctx, count: 2 }).length).toBeLessThanOrEqual(2);
  });
});

describe('chests are not gambling', () => {
  it('always gives something', () => {
    for (const chest of CHESTS) {
      const r = openChest(chest, new Set(), () => 0);
      expect(r.itemId).not.toBe('');
      expect(r.coins).toBeGreaterThan(0);
    }
  });

  it('never repeats an item she already owns, and pays extra instead', () => {
    const chest = CHESTS[0];
    const owned = new Set(chest.pool);
    const r = openChest(chest, owned, () => 0.5);
    expect(r.itemId).toBe('');
    expect(r.coins).toBeGreaterThan(chest.coinBonus[0]);
  });

  it('costs earned gems only — nothing in the catalogue has a money price', () => {
    for (const item of CATALOGUE) {
      expect(Object.keys(item.cost).every((k) => k === 'coins' || k === 'gems')).toBe(true);
    }
  });
});
