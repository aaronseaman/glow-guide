import { describe, expect, it } from 'vitest';
import { computeMetrics, constellation, newlyReached } from '../src/game/progress';
import type { Attempt, Wallet, WeatherEntry } from '../src/db/types';

const wallet: Wallet = { id: 'wallet', coins: 0, gems: 0, stars: 12, lifetimeCoins: 0, lifetimeGems: 0 };

const attempt = (over: Partial<Attempt>): Attempt => ({
  at: Date.now(), day: '2026-01-01', questId: 'q', needId: 'me',
  outcome: 'completed', helpfulness: 'unanswered', minutesOffered: null, ...over,
});

const weather = (over: Partial<WeatherEntry>): WeatherEntry => ({
  day: '2026-01-01', at: Date.now(), weather: 'soft', underneath: [], ...over,
});

describe('metrics', () => {
  it('counts asking as its own achievement', () => {
    const m = computeMetrics(wallet, [attempt({ questId: 'village-ask-directly' })], []);
    expect(m.asks).toBe(1);
  });

  it('counts showing up on hard days once per day', () => {
    const m = computeMetrics(
      wallet,
      [attempt({ day: '2026-01-02' }), attempt({ day: '2026-01-02' })],
      [weather({ day: '2026-01-02', weather: 'stormy' })],
    );
    expect(m.hardDaysShownUp).toBe(1);
  });

  it('never counts baby development as the mother’s score', () => {
    const m = computeMetrics(wallet, [], []);
    expect(Object.keys(m)).not.toContain('babyMilestones');
  });
});

describe('milestones', () => {
  it('grants each milestone only once', () => {
    const m = computeMetrics(wallet, [], []);
    const first = newlyReached(m, []);
    expect(first.some((x) => x.id === 'ms-ten-stars')).toBe(true);
    const second = newlyReached(m, first.map((x) => ({ id: x.id, at: Date.now(), source: 'milestone' as const })));
    expect(second).toHaveLength(0);
  });
});

describe('constellation', () => {
  it('is stable: yesterday’s sky is a prefix of today’s', () => {
    const before = constellation(10);
    const after = constellation(11);
    for (let i = 0; i < 10; i++) {
      expect(after[i].x).toBeCloseTo(before[i].x, 5);
    }
  });

  it('handles zero and one star without dividing by zero', () => {
    expect(constellation(0)).toHaveLength(0);
    expect(Number.isFinite(constellation(1)[0].x)).toBe(true);
  });
});
