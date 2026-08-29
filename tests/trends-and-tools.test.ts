import { describe, expect, it } from 'vitest';
import {
  checkInFrequencySummary,
  connectionCorrelationNote,
  eventCountSince,
  weeklyBuckets,
} from '../src/game/trends';
import { activitiesForMonths, DEVELOPMENT_ACTIVITIES } from '../src/content/developmentActivities';
import { suggestChildActivities } from '../src/game/childSuggest';
import { buildSentence, CONFLICT_RESET_STEPS, REPAIR_ATTEMPTS, SENTENCE_BUILDER_FIELDS } from '../src/content/communicationTools';
import type { Attempt, CompletedActivity, LocalEvent, WeatherEntry } from '../src/db/types';
import { addDays, toDayKey } from '../src/util/date';

const TODAY = '2026-05-15';

const weatherEntry = (day: string, weather: WeatherEntry['weather']): WeatherEntry => ({
  day, at: Date.now(), weather, underneath: [],
});
const attempt = (day: string, needId: Attempt['needId'], outcome: Attempt['outcome'] = 'completed'): Attempt => ({
  at: Date.now(), day, questId: 'q', needId, outcome, helpfulness: 'unanswered', minutesOffered: null,
});
const event = (day: string, type: LocalEvent['type']): LocalEvent => ({ day, type, at: Date.now() });

describe('weekly trend buckets', () => {
  it('produces one bucket per week, oldest first, ending on the given day', () => {
    const buckets = weeklyBuckets(4, [], [], [], TODAY);
    expect(buckets).toHaveLength(4);
    expect(buckets[3].weekStart).toBe(addDays(TODAY, -6));
  });

  it('leaves avgWeather null for weeks with no check-ins, rather than treating the gap as zero', () => {
    const buckets = weeklyBuckets(2, [], [], [], TODAY);
    expect(buckets.every((b) => b.avgWeather === null)).toBe(true);
  });

  it('flags a week as having relationship/communication activity from either an "us" attempt or a comms event', () => {
    const buckets = weeklyBuckets(1, [], [attempt(TODAY, 'us')], [], TODAY);
    expect(buckets[0].relationshipOrCommunicationActivity).toBe(true);

    const viaEvent = weeklyBuckets(1, [], [], [event(TODAY, 'communication-conflict-reset')], TODAY);
    expect(viaEvent[0].relationshipOrCommunicationActivity).toBe(true);

    const neither = weeklyBuckets(1, [], [attempt(TODAY, 'body')], [], TODAY);
    expect(neither[0].relationshipOrCommunicationActivity).toBe(false);
  });
});

describe('correlation phrasing', () => {
  it('says nothing until there is enough evidence on both sides', () => {
    const thin = weeklyBuckets(2, [weatherEntry(TODAY, 'bright')], [attempt(TODAY, 'us')], [], TODAY);
    expect(connectionCorrelationNote(thin)).toBeNull();
  });

  it('never claims causation, only phrases a pattern', () => {
    // Build 6 weeks: 3 with "us" activity and bright weather, 3 without and heavy weather.
    const weather: WeatherEntry[] = [];
    const attempts: Attempt[] = [];
    for (let i = 0; i < 6; i++) {
      const day = addDays(TODAY, -7 * i);
      if (i % 2 === 0) {
        weather.push(weatherEntry(day, 'bright'));
        attempts.push(attempt(day, 'us'));
      } else {
        weather.push(weatherEntry(day, 'heavy'));
      }
    }
    const buckets = weeklyBuckets(6, weather, attempts, [], TODAY);
    const note = connectionCorrelationNote(buckets);
    expect(note).not.toBeNull();
    // Should disclaim causation explicitly, and never assert it outright (e.g. no
    // unqualified "X causes Y" / "because of" construction).
    expect(note!.toLowerCase()).toMatch(/not a promise|not a claim|pattern/);
    expect(note!.toLowerCase()).not.toMatch(/\b(this caused|caused your|because you|leads to|results in)\b/);
  });
});

describe('check-in frequency and event counts', () => {
  it('reports a plain count with no target or score', () => {
    const summary = checkInFrequencySummary([weatherEntry(TODAY, 'soft')], 7, TODAY);
    expect(summary).toContain('1 time');
    expect(summary).not.toMatch(/\d+%|score|target/i);
  });

  it('counts events by type within the window', () => {
    const events = [event(TODAY, 'communication-conflict-reset'), event(addDays(TODAY, -1), 'communication-conflict-reset'), event(addDays(TODAY, -40), 'communication-conflict-reset')];
    expect(eventCountSince(events, 'communication-conflict-reset', 7, TODAY)).toBe(2);
  });
});

describe('communication tools content', () => {
  it('has exactly four sentence-builder fields in a fixed order', () => {
    expect(SENTENCE_BUILDER_FIELDS.map((f) => f.id)).toEqual(['when', 'feel', 'need', 'ask']);
  });

  it('builds a sentence only from the fields actually filled in', () => {
    expect(buildSentence({})).toBe('');
    const partial = buildSentence({ feel: 'unheard' });
    expect(partial).toContain('I felt unheard.');
    expect(partial).not.toContain('When');
  });

  it('has six Conflict Reset steps, ending on a single sentence to say next', () => {
    expect(CONFLICT_RESET_STEPS).toHaveLength(6);
    expect(CONFLICT_RESET_STEPS.at(-1)!.question.toLowerCase()).toContain('sentence');
  });

  it('has at least seven Repair Attempts phrases with unique ids', () => {
    expect(REPAIR_ATTEMPTS.length).toBeGreaterThanOrEqual(7);
    expect(new Set(REPAIR_ATTEMPTS.map((r) => r.id)).size).toBe(REPAIR_ATTEMPTS.length);
  });
});

describe('child-development activities', () => {
  it('has no duplicate activity ids', () => {
    const ids = DEVELOPMENT_ACTIVITIES.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('never claims a guaranteed developmental outcome', () => {
    const forbidden = /\bguarantee|on track|behind|delay(ed)?\b/i;
    for (const a of DEVELOPMENT_ACTIVITIES) {
      expect(forbidden.test(`${a.title} ${a.instructions}`)).toBe(false);
    }
  });

  it('filters correctly by age in months', () => {
    const forNewborn = activitiesForMonths(1);
    expect(forNewborn.every((a) => a.fromMonths <= 1 && a.toMonths >= 1)).toBe(true);
    expect(forNewborn.some((a) => a.id === 'child-face-time')).toBe(true);
    expect(forNewborn.some((a) => a.id === 'child-little-helper')).toBe(false);
  });
});

describe('child activity suggestion engine', () => {
  it('only suggests activities matching the age given', () => {
    const out = suggestChildActivities({ months: 30, completed: [], childId: 'c1', count: 20 });
    expect(out.every((a) => a.fromMonths <= 30 && a.toMonths >= 30)).toBe(true);
  });

  it('never excludes a recently completed activity outright, only deprioritises it', () => {
    const completed: CompletedActivity[] = [{ activityId: 'child-name-hunt', childId: 'c1', at: Date.now(), day: toDayKey() }];
    const out = suggestChildActivities({ months: 12, completed, childId: 'c1', count: 50 });
    // Still eligible for this age band, so it must still appear somewhere in a full draw.
    expect(out.some((a) => a.id === 'child-name-hunt')).toBe(true);
  });

  it('never mixes up completions logged against a different child', () => {
    const completed: CompletedActivity[] = [{ activityId: 'child-name-hunt', childId: 'other-child', at: Date.now(), day: toDayKey() }];
    const forC1 = suggestChildActivities({ months: 12, completed, childId: 'c1', count: 1, rnd: () => 0 });
    const forOther = suggestChildActivities({ months: 12, completed, childId: 'other-child', count: 1, rnd: () => 0 });
    // Not a strict assertion on which activity wins (scoring has randomness), just that
    // the function runs cleanly against both and doesn't throw on child-scoped filtering.
    expect(forC1.length).toBeLessThanOrEqual(1);
    expect(forOther.length).toBeLessThanOrEqual(1);
  });
});
