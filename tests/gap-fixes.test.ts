import { describe, expect, it } from 'vitest';
import { hashPin, isValidPinFormat, verifyPin } from '../src/safety/pin';
import { dailyActivity } from '../src/game/trends';
import { gentlePatternNote, watchForFrequency } from '../src/game/watchForTrend';
import { pickLeastRecentlyShown } from '../src/game/childSuggest';
import { WATCH_FOR_ITEMS } from '../src/content/watchFor';
import { WOULD_YOU_RATHER } from '../src/content/wouldYouRather';
import { DESIRE_CARDS } from '../src/content/desireCards';
import { CONNECTION_CHALLENGES } from '../src/content/connectionChallenges';
import type { Attempt, WatchForCheckIn, WeatherEntry } from '../src/db/types';

describe('PIN hashing', () => {
  it('never stores the PIN itself — the hash is not equal to the PIN', async () => {
    const hash = await hashPin('1234');
    expect(hash).not.toBe('1234');
    expect(hash.length).toBeGreaterThan(20);
  });

  it('verifies a correct PIN and rejects an incorrect one', async () => {
    const hash = await hashPin('4821');
    expect(await verifyPin('4821', hash)).toBe(true);
    expect(await verifyPin('0000', hash)).toBe(false);
  });

  it('is deterministic — the same PIN always hashes the same way', async () => {
    expect(await hashPin('9999')).toBe(await hashPin('9999'));
  });

  it('validates PIN format as 4 to 8 digits only', () => {
    expect(isValidPinFormat('1234')).toBe(true);
    expect(isValidPinFormat('12345678')).toBe(true);
    expect(isValidPinFormat('123')).toBe(false);
    expect(isValidPinFormat('123456789')).toBe(false);
    expect(isValidPinFormat('abcd')).toBe(false);
  });
});

const checkIn = (day: string, patternId: string, value: WatchForCheckIn['value']): WatchForCheckIn => ({
  at: Date.now(),
  day,
  patternId,
  value,
});

describe('Watch For — honesty-safe check-in', () => {
  it('every pattern has a positively-framed noticedPrompt, not a leading accusation', () => {
    for (const item of WATCH_FOR_ITEMS) {
      expect(item.noticedPrompt.length).toBeGreaterThan(0);
      // Should read as a question about the reader, not a statement about a partner.
      expect(/\byou\b/i.test(item.noticedPrompt)).toBe(true);
    }
  });

  it('says nothing at all with too little evidence, even if every answer was "yes"', () => {
    const entries = [checkIn('2026-01-01', 'wf-criticism', 'yes'), checkIn('2026-01-02', 'wf-criticism', 'yes')];
    expect(gentlePatternNote(entries)).toBeNull();
  });

  it('says nothing when there is plenty of evidence but it is mostly "no"', () => {
    const entries = [
      checkIn('2026-01-01', 'wf-criticism', 'no'),
      checkIn('2026-01-02', 'wf-criticism', 'no'),
      checkIn('2026-01-03', 'wf-criticism', 'no'),
      checkIn('2026-01-04', 'wf-criticism', 'a-little'),
    ];
    expect(gentlePatternNote(entries)).toBeNull();
  });

  it('produces a gentle note once a pattern is flagged often enough, and it never says "worse"', () => {
    const entries = [
      checkIn('2026-01-01', 'wf-stonewalling', 'yes'),
      checkIn('2026-01-02', 'wf-stonewalling', 'yes'),
      checkIn('2026-01-03', 'wf-stonewalling', 'a-little'),
      checkIn('2026-01-04', 'wf-stonewalling', 'yes'),
    ];
    const note = gentlePatternNote(entries, 30, '2026-01-05');
    expect(note).not.toBeNull();
    expect(note!.toLowerCase()).not.toMatch(/worse|declining|getting worse|failing/);
  });

  it('computes frequency per pattern independently — one pattern flagged does not affect another\u2019s count', () => {
    const entries = [
      checkIn('2026-01-01', 'wf-criticism', 'yes'),
      checkIn('2026-01-01', 'wf-contempt', 'no'),
    ];
    const freq = watchForFrequency(entries, 30, '2026-01-05');
    const criticism = freq.find((f) => f.patternId === 'wf-criticism');
    const contempt = freq.find((f) => f.patternId === 'wf-contempt');
    expect(criticism?.concernRatio).toBe(1);
    expect(contempt?.concernRatio).toBe(0);
  });
});

describe('calendar heatmap data', () => {
  it('produces exactly one entry per requested day, oldest first', () => {
    const days = dailyActivity([], [], 7, '2026-01-10');
    expect(days).toHaveLength(7);
    expect(days[0].day).toBe('2026-01-04');
    expect(days[6].day).toBe('2026-01-10');
  });

  it('never marks a day with no logs as anything other than zero — no implied penalty', () => {
    const days = dailyActivity([], [], 5, '2026-01-10');
    expect(days.every((d) => d.count === 0)).toBe(true);
  });

  it('counts both weather entries and attempts toward the same day\u2019s total', () => {
    const weather: WeatherEntry[] = [{ day: '2026-01-10', at: Date.now(), weather: 'soft', underneath: [] }];
    const attempts: Attempt[] = [
      { at: Date.now(), day: '2026-01-10', questId: 'q', needId: 'me', outcome: 'completed', helpfulness: 'unanswered', minutesOffered: null },
    ];
    const days = dailyActivity(weather, attempts, 3, '2026-01-10');
    expect(days.at(-1)?.count).toBe(2);
  });
});

describe('development tip rotation', () => {
  const windows = [
    { id: 'w1', fromMonths: 0, toMonths: 12, title: 'A', note: 'a' },
    { id: 'w2', fromMonths: 0, toMonths: 12, title: 'B', note: 'b' },
  ];

  it('picks the first eligible window when nothing has been shown yet', () => {
    const picked = pickLeastRecentlyShown(windows, []);
    expect(picked?.id).toBe('w1');
  });

  it('rotates to the other window once the first has been shown', () => {
    const picked = pickLeastRecentlyShown(windows, [{ tipId: 'w1', shownAt: Date.now() }]);
    expect(picked?.id).toBe('w2');
  });

  it('returns null when there is nothing eligible', () => {
    expect(pickLeastRecentlyShown([], [])).toBeNull();
  });
});

describe('new Sexy Time sub-game content', () => {
  it('Would You Rather has no duplicate ids and every pair has two distinct options', () => {
    const ids = WOULD_YOU_RATHER.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of WOULD_YOU_RATHER) expect(p.optionA).not.toBe(p.optionB);
  });

  it('Desire Cards has no duplicate ids', () => {
    const ids = DESIRE_CARDS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('Connection Challenges mixes sexual and non-sexual entries, as the brief specified', () => {
    expect(CONNECTION_CHALLENGES.some((c) => c.sexual)).toBe(true);
    expect(CONNECTION_CHALLENGES.some((c) => !c.sexual)).toBe(true);
  });
});
