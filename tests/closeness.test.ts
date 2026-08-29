import { describe, expect, it } from 'vitest';
import { CLOSENESS_SETS, CLOSENESS_SETS_BY_NUMBER, CLOSENESS_SET_REWARD } from '../src/content/closenessQuestions';

describe('closeness question sets', () => {
  it('has exactly three sets of exactly twelve questions each — 36 total', () => {
    expect(CLOSENESS_SETS).toHaveLength(3);
    for (const s of CLOSENESS_SETS) expect(s.questions).toHaveLength(12);
    const total = CLOSENESS_SETS.reduce((sum, s) => sum + s.questions.length, 0);
    expect(total).toBe(36);
  });

  it('has no duplicate question ids across all three sets', () => {
    const ids = CLOSENESS_SETS.flatMap((s) => s.questions.map((q) => q.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('is reachable by set number 1, 2, and 3', () => {
    expect(CLOSENESS_SETS_BY_NUMBER[1].set).toBe(1);
    expect(CLOSENESS_SETS_BY_NUMBER[2].set).toBe(2);
    expect(CLOSENESS_SETS_BY_NUMBER[3].set).toBe(3);
  });

  it('does not reproduce the exact wording of the well-known published source list', () => {
    // Spot-check a handful of the most distinctive phrases from the original,
    // verbatim-pasted source text — none of them should appear unchanged here.
    const verbatimPhrases = [
      'Given the choice of anyone in the world, whom would you want as a dinner',
      'Would you like to be famous? In what way?',
      'What would constitute a \u201cperfect\u201d day for you?',
      'Take four minutes and tell your partner your life story in as much detail as',
      'Make three true \u201cwe\u201d statements each',
      'Your house, containing everything you own, catches fire',
    ];
    const allText = CLOSENESS_SETS.flatMap((s) => s.questions.map((q) => q.text)).join(' | ');
    for (const phrase of verbatimPhrases) {
      expect(allText).not.toContain(phrase);
    }
  });

  it('reward increases from set 1 to set 3, matching the "deeper ask, bigger reward" pattern', () => {
    expect(CLOSENESS_SET_REWARD[2].coins).toBeGreaterThan(CLOSENESS_SET_REWARD[1].coins);
    expect(CLOSENESS_SET_REWARD[3].coins).toBeGreaterThan(CLOSENESS_SET_REWARD[2].coins);
    expect(CLOSENESS_SET_REWARD[3].gems).toBeGreaterThan(CLOSENESS_SET_REWARD[1].gems);
  });

  it('every reward is coins and/or gems only, never anything else', () => {
    for (const set of [1, 2, 3] as const) {
      expect(Object.keys(CLOSENESS_SET_REWARD[set]).sort()).toEqual(['coins', 'gems']);
    }
  });
});
