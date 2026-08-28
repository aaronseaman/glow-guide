import { describe, expect, it } from 'vitest';
import {
  applyReward,
  calculateReward,
  PARTICIPATION_COINS,
  spend,
  TAPER_END,
  taperMultiplier,
} from '../src/game/rewards';
import type { Wallet } from '../src/db/types';

const wallet = (over: Partial<Wallet> = {}): Wallet => ({
  id: 'wallet',
  coins: 100,
  gems: 5,
  stars: 3,
  lifetimeCoins: 100,
  lifetimeGems: 5,
  ...over,
});

const base = {
  helpfulness: 'unanswered' as const,
  baseCoins: 10,
  interactionsToday: 0,
  safetyLevel: 'normal' as const,
};

describe('participation over performance', () => {
  it('pays the same for "nothing in me today" as for any other honest answer', () => {
    const nothing = calculateReward({ ...base, outcome: 'nothing-in-me' });
    const skipped = calculateReward({ ...base, outcome: 'skipped' });
    expect(nothing.coins).toBe(PARTICIPATION_COINS);
    expect(nothing.coins).toBe(skipped.coins);
    expect(nothing.stars).toBe(1);
  });

  it('awards a star for every check-in, whatever the outcome', () => {
    for (const outcome of ['completed', 'skipped', 'not-today', 'nothing-in-me'] as const) {
      expect(calculateReward({ ...base, outcome }).stars).toBe(1);
    }
  });

  it('does not vary with mood', () => {
    // Mood is not an input to the economy at all — this is enforced by the type.
    const a = calculateReward({ ...base, outcome: 'completed' });
    const b = calculateReward({ ...base, outcome: 'completed' });
    expect(a.coins).toBe(b.coins);
  });
});

describe('anti-engagement taper', () => {
  it('pays full value early in the day', () => {
    expect(taperMultiplier(0)).toBe(1);
    expect(taperMultiplier(3)).toBe(1);
  });

  it('tapers to nothing rather than escalating', () => {
    expect(taperMultiplier(5)).toBeLessThan(1);
    expect(taperMultiplier(TAPER_END)).toBe(0);
    expect(taperMultiplier(TAPER_END + 10)).toBe(0);
  });

  it('says "enough for today" once the taper bottoms out', () => {
    const r = calculateReward({ ...base, outcome: 'completed', interactionsToday: TAPER_END });
    expect(r.coins).toBe(0);
    expect(r.enoughForToday).toBe(true);
  });
});

describe('crisis mode', () => {
  it('switches the economy off entirely', () => {
    for (const level of ['human-support', 'urgent'] as const) {
      const r = calculateReward({ ...base, outcome: 'completed', safetyLevel: level });
      expect(r).toMatchObject({ coins: 0, gems: 0, stars: 0, suppressedByCrisis: true });
    }
  });
});

describe('no negative currency, no streak penalty', () => {
  it('never lets a wallet go negative', () => {
    const w = applyReward(wallet({ coins: 0, gems: 0 }), { coins: -50, gems: -5, stars: 0 });
    expect(w.coins).toBe(0);
    expect(w.gems).toBe(0);
  });

  it('never reduces stars', () => {
    const w = applyReward(wallet(), { coins: 0, gems: 0, stars: -4 });
    expect(w.stars).toBe(3);
  });

  it('refuses a purchase rather than going into debt', () => {
    expect(spend(wallet({ coins: 10 }), { coins: 40 })).toBeNull();
    expect(spend(wallet(), { gems: 99 })).toBeNull();
    expect(spend(wallet(), { coins: 40 })?.coins).toBe(60);
  });
});
