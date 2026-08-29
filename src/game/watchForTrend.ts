import type { WatchForCheckIn, WatchForValue } from '../db/types';
import { addDays, daysBetween, toDayKey } from '../util/date';

/** Same evidence-threshold philosophy as content/insightRules.ts: say nothing until
 *  there's enough of a pattern to be worth saying, and never on a single answer. */
const MIN_CHECKINS_FOR_NOTE = 4;
const CONCERN_RATIO_THRESHOLD = 0.5; // half or more of recent check-ins flagged

const VALUE_WEIGHT: Record<WatchForValue, number> = { no: 0, 'a-little': 0.5, yes: 1 };

export interface PatternFrequency {
  patternId: string;
  checkIns: number;
  concernRatio: number; // 0..1, weighted average of recent answers for this pattern
}

/** Frequency per pattern over the last `days`, used by both Trends and the gentle
 *  nudge below. Never colour-coded as "bad" — see Trends.tsx for the neutral palette. */
export function watchForFrequency(entries: WatchForCheckIn[], days: number, today: string = toDayKey()): PatternFrequency[] {
  const since = addDays(today, -(days - 1));
  const recent = entries.filter((e) => daysBetween(since, e.day) >= 0);

  const byPattern = new Map<string, WatchForCheckIn[]>();
  for (const e of recent) {
    const list = byPattern.get(e.patternId) ?? [];
    list.push(e);
    byPattern.set(e.patternId, list);
  }

  return Array.from(byPattern.entries()).map(([patternId, list]) => ({
    patternId,
    checkIns: list.length,
    concernRatio: list.reduce((sum, e) => sum + VALUE_WEIGHT[e.value], 0) / list.length,
  }));
}

/**
 * A single, cautious observation — or null if there isn't enough evidence yet, or if
 * nothing crosses the threshold. This never says "getting worse", never compares to a
 * past period, and never names a specific incident — only that a pattern has shown up
 * often enough lately to be worth naming, phrased as a nudge toward a tool that
 * already exists in the app, not as a warning.
 */
export function gentlePatternNote(entries: WatchForCheckIn[], days = 30, today: string = toDayKey()): string | null {
  const freq = watchForFrequency(entries, days, today);
  const candidate = freq.find((f) => f.checkIns >= MIN_CHECKINS_FOR_NOTE && f.concernRatio >= CONCERN_RATIO_THRESHOLD);
  if (!candidate) return null;

  return 'One of the Watch For patterns has come up fairly often in your last few check-ins. Conflict Reset or Help Me Say This, in Journey \u2192 Tools, might be worth a look this week.';
}
